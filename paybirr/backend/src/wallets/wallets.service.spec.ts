import { Test, TestingModule } from '@nestjs/testing';
import { WalletsService } from './wallets.service';
import { PrismaService } from '../prisma/prisma.service';

describe('WalletsService', () => {
  let service: WalletsService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WalletsService,
        {
          provide: PrismaService,
          useValue: {
            wallet: {
              findMany: jest.fn(),
              findUnique: jest.fn(),
              create: jest.fn(),
              update: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    service = module.get<WalletsService>(WalletsService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should update balance correctly', async () => {
    const wallet = { id: 'w1', balance: 100 };
    jest.spyOn(prisma.wallet, 'findUnique').mockResolvedValue(wallet as any);
    jest.spyOn(prisma.wallet, 'update').mockResolvedValue({ ...wallet, balance: 150 } as any);

    const result = await service.updateBalance('w1', 50);
    expect(result.balance).toBe(150);
  });

  it('should throw error for insufficient funds', async () => {
    const wallet = { id: 'w1', balance: 100 };
    jest.spyOn(prisma.wallet, 'findUnique').mockResolvedValue(wallet as any);

    await expect(service.updateBalance('w1', -150)).rejects.toThrow('Insufficient funds');
  });
});
