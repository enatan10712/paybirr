import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

describe('AuthService', () => {
  let service: AuthService;
  let usersService: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {
            findOneByPhone: jest.fn(),
            create: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn(() => 'test_token'),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    usersService = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('validateUser', () => {
    it('should return user without password if valid', async () => {
      const password = 'password123';
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = { id: '1', phoneNumber: '0911223344', password: hashedPassword, role: 'CUSTOMER' };

      jest.spyOn(usersService, 'findOneByPhone').mockResolvedValue(user as any);

      const result = await service.validateUser('0911223344', password);
      expect(result).toBeDefined();
      expect(result.password).toBeUndefined();
      expect(result.phoneNumber).toBe(user.phoneNumber);
    });

    it('should return null if invalid password', async () => {
      const password = 'password123';
      const hashedPassword = await bcrypt.hash('different_password', 10);
      const user = { id: '1', phoneNumber: '0911223344', password: hashedPassword };

      jest.spyOn(usersService, 'findOneByPhone').mockResolvedValue(user as any);

      const result = await service.validateUser('0911223344', password);
      expect(result).toBeNull();
    });
  });
});
