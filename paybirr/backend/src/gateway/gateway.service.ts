import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TransactionType, TransactionStatus } from '@prisma/client';

@Injectable()
export class GatewayService {
  constructor(private prisma: PrismaService) {}

  async validateApiKey(apiKey: string) {
    const merchant = await this.prisma.merchant.findUnique({
      where: { apiKey },
    });
    if (!merchant) throw new UnauthorizedException('Invalid API Key');
    return merchant;
  }

  async createPayment(merchantId: string, amount: number, currency: string, reference: string, metadata?: any) {
    return this.prisma.transaction.create({
      data: {
        type: TransactionType.PAYMENT,
        status: TransactionStatus.PENDING,
        amount,
        currency,
        merchantId,
        reference,
        metadata,
      },
    });
  }

  async verifyPayment(reference: string) {
    return this.prisma.transaction.findUnique({
      where: { reference },
    });
  }

  async refund(reference: string) {
    return this.prisma.transaction.update({
      where: { reference },
      data: { status: TransactionStatus.REFUNDED },
    });
  }
}
