import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MerchantsService {
  constructor(private prisma: PrismaService) {}

  async register(userId: string, data: any) {
    return this.prisma.merchant.create({
      data: {
        userId,
        businessName: data.businessName,
        businessType: data.businessType,
        tinNumber: data.tinNumber,
        businessAddress: data.businessAddress,
      },
    });
  }

  async getProfile(userId: string) {
    return this.prisma.merchant.findUnique({
      where: { userId },
    });
  }

  async regenerateApiKey(userId: string) {
    return this.prisma.merchant.update({
      where: { userId },
      data: { apiKey: require('crypto').randomUUID() },
    });
  }
}
