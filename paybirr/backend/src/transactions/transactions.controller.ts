import { Controller, Post, Get, Body, UseGuards, Request, Query } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('transactions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('transactions')
export class TransactionsController {
  constructor(private transactionsService: TransactionsService) {}

  @Post('transfer')
  @ApiOperation({ summary: 'Transfer money to another user' })
  async transfer(@Request() req, @Body() body: any) {
    return this.transactionsService.transfer(
      req.user.userId,
      body.receiverPhone,
      body.amount,
      body.description
    );
  }

  @Get()
  @ApiOperation({ summary: 'Get transaction history' })
  async findAll(@Request() req) {
    return this.transactionsService.findAllByUser(req.user.userId);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get spending analytics' })
  async getStats(@Request() req) {
    return this.transactionsService.getStats(req.user.userId);
  }
}
