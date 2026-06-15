import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WalletsService {
  constructor(private prisma: PrismaService) {}

  async findAllByUser(userId: string) {
    return this.prisma.wallet.findMany({
      where: { userId },
    });
  }

  async findOne(id: string) {
    const wallet = await this.prisma.wallet.findUnique({
      where: { id },
    });
    if (!wallet) throw new NotFoundException('Wallet not found');
    return wallet;
  }

  async create(userId: string, currency: string = 'ETB') {
    return this.prisma.wallet.create({
      data: {
        userId,
        currency,
        balance: 0,
        isDefault: false,
      },
    });
  }

  async updateBalance(id: string, amount: number) {
    const wallet = await this.findOne(id);
    const newBalance = Number(wallet.balance) + amount;

    if (newBalance < 0) {
      throw new Error('Insufficient funds');
    }

    return this.prisma.wallet.update({
      where: { id },
      data: { balance: newBalance },
    });
  }
}
