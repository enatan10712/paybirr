import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { KYCStatus } from '@prisma/client';

@Injectable()
export class KycService {
  constructor(private prisma: PrismaService) {}

  async submitKyc(userId: string, data: any) {
    return this.prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: userId },
        data: { kycStatus: KYCStatus.PENDING },
      });

      return tx.kYC.create({
        data: {
          userId,
          idType: data.idType,
          idNumber: data.idNumber,
          idImageFront: data.idImageFront,
          idImageBack: data.idImageBack,
          selfieImage: data.selfieImage,
        },
      });
    });
  }

  async getStatus(userId: string) {
    return this.prisma.kYC.findUnique({
      where: { userId },
    });
  }

  async verifyKyc(kycId: string, status: KYCStatus, reason?: string) {
    const kyc = await this.prisma.kYC.findUnique({ where: { id: kycId } });

    return this.prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: kyc.userId },
        data: { kycStatus: status },
      });

      return tx.kYC.update({
        where: { id: kycId },
        data: {
          verifiedAt: status === KYCStatus.APPROVED ? new Date() : null,
          rejectionReason: reason
        },
      });
    });
  }
}
