import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './prisma/prisma.module';
import { WalletsModule } from './wallets/wallets.module';
import { TransactionsModule } from './transactions/transactions.module';
import { KycModule } from './kyc/kyc.module';
import { MerchantsModule } from './merchants/merchants.module';
import { AgentsModule } from './agents/agents.module';
import { GatewayModule } from './gateway/gateway.module';

@Module({
  imports: [AuthModule, UsersModule, PrismaModule, WalletsModule, TransactionsModule, KycModule, MerchantsModule, AgentsModule, GatewayModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
