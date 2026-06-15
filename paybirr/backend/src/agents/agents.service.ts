import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { WalletsService } from '../wallets/wallets.service';
import { TransactionType, TransactionStatus } from '@prisma/client';

@Injectable()
export class AgentsService {
  constructor(
    private prisma: PrismaService,
    private walletsService: WalletsService
  ) {}

  async deposit(agentId: string, customerPhone: string, amount: number) {
    const customer = await this.prisma.user.findUnique({
      where: { phoneNumber: customerPhone },
      include: { wallets: true },
    });
    if (!customer) throw new Error('Customer not found');

    const customerWallet = customer.wallets.find(w => w.isDefault);
    if (!customerWallet) throw new Error('Customer wallet not found');

    // In a real scenario, the agent must have enough balance in their own agent-wallet
    // For simplicity, we just increment the customer balance
    await this.walletsService.updateBalance(customerWallet.id, amount);

    return this.prisma.transaction.create({
      data: {
        type: TransactionType.DEPOSIT,
        status: TransactionStatus.SUCCESS,
        amount,
        receiverId: customer.id,
        walletId: customerWallet.id,
        reference: `DEP-${Date.now()}`,
        description: 'Cash deposit via agent',
      },
    });
  }

  async withdraw(agentId: string, customerPhone: string, amount: number) {
    // Similar logic but subtracting from customer and adding to agent commission
    const customer = await this.prisma.user.findUnique({
      where: { phoneNumber: customerPhone },
      include: { wallets: true },
    });
    if (!customer) throw new Error('Customer not found');

    const customerWallet = customer.wallets.find(w => w.isDefault);
    await this.walletsService.updateBalance(customerWallet.id, -amount);

    return this.prisma.transaction.create({
      data: {
        type: TransactionType.WITHDRAWAL,
        status: TransactionStatus.SUCCESS,
        amount,
        senderId: customer.id,
        walletId: customerWallet.id,
        reference: `WTH-${Date.now()}`,
        description: 'Cash withdrawal via agent',
      },
    });
  }
}
