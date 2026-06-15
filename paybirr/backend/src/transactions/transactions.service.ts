import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { WalletsService } from '../wallets/wallets.service';
import { TransactionType, TransactionStatus } from '@prisma/client';

@Injectable()
export class TransactionsService {
  constructor(
    private prisma: PrismaService,
    private walletsService: WalletsService
  ) {}

  async transfer(senderId: string, receiverPhone: string, amount: number, description?: string) {
    return this.prisma.$transaction(async (tx) => {
      const receiver = await tx.user.findUnique({
        where: { phoneNumber: receiverPhone },
        include: { wallets: true },
      });

      if (!receiver) throw new Error('Receiver not found');

      const senderWallets = await tx.wallet.findMany({ where: { userId: senderId } });
      const senderWallet = senderWallets.find(w => w.isDefault);
      const receiverWallet = receiver.wallets.find(w => w.isDefault);

      if (!senderWallet || !receiverWallet) throw new Error('Wallet not found');

      if (Number(senderWallet.balance) < amount) {
        throw new Error('Insufficient funds');
      }

      // Decrement sender
      await tx.wallet.update({
        where: { id: senderWallet.id },
        data: { balance: { decrement: amount } },
      });

      // Increment receiver
      await tx.wallet.update({
        where: { id: receiverWallet.id },
        data: { balance: { increment: amount } },
      });

      return tx.transaction.create({
        data: {
          type: TransactionType.TRANSFER,
          status: TransactionStatus.SUCCESS,
          amount,
          senderId,
          receiverId: receiver.id,
          walletId: senderWallet.id,
          reference: `TRF-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          description,
        },
      });
    });
  }

  async findAllByUser(userId: string) {
    return this.prisma.transaction.findMany({
      where: {
        OR: [
          { senderId: userId },
          { receiverId: userId },
        ],
      },
      orderBy: { createdAt: 'desc' },
      take: 50, // Limit for performance
    });
  }

  async getStats(userId: string) {
    const aggregations = await this.prisma.transaction.aggregate({
      where: { senderId: userId, status: TransactionStatus.SUCCESS },
      _sum: { amount: true },
    });

    const receivedAgg = await this.prisma.transaction.aggregate({
      where: { receiverId: userId, status: TransactionStatus.SUCCESS },
      _sum: { amount: true },
    });

    return {
      totalSent: aggregations._sum.amount || 0,
      totalReceived: receivedAgg._sum.amount || 0
    };
  }
}
