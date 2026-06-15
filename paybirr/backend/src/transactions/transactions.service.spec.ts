import { Test, TestingModule } from '@nestjs/testing';
import { TransactionsService } from './transactions.service';
import { PrismaService } from '../prisma/prisma.service';
import { WalletsService } from '../wallets/wallets.service';

describe('TransactionsService', () => {
  let service: TransactionsService;
  let prisma: PrismaService;
  let walletsService: WalletsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TransactionsService,
        {
          provide: PrismaService,
          useValue: {
            user: { findUnique: jest.fn() },
            transaction: { create: jest.fn(), findMany: jest.fn() },
          },
        },
        {
          provide: WalletsService,
          useValue: {
            findAllByUser: jest.fn(),
            updateBalance: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<TransactionsService>(TransactionsService);
    prisma = module.get<PrismaService>(PrismaService);
    walletsService = module.get<WalletsService>(WalletsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should process transfer correctly', async () => {
    const senderId = 's1';
    const receiverPhone = '0911223344';
    const amount = 100;

    jest.spyOn(prisma.user, 'findUnique').mockResolvedValue({
      id: 'r1',
      wallets: [{ id: 'w2', isDefault: true }],
    } as any);

    jest.spyOn(walletsService, 'findAllByUser').mockResolvedValue([
      { id: 'w1', isDefault: true },
    ] as any);

    jest.spyOn(prisma.transaction, 'create').mockResolvedValue({
      id: 't1',
      amount,
      status: 'SUCCESS',
    } as any);

    const result = await service.transfer(senderId, receiverPhone, amount);
    expect(result.amount).toBe(100);
    expect(walletsService.updateBalance).toHaveBeenCalledWith('w1', -100);
    expect(walletsService.updateBalance).toHaveBeenCalledWith('w2', 100);
  });
});
