import { Controller, Post, Get, Body, Headers, Param, Query } from '@nestjs/common';
import { GatewayService } from './gateway.service';
import { ApiTags, ApiOperation, ApiHeader } from '@nestjs/swagger';

@ApiTags('gateway')
@Controller('v1/gateway')
export class GatewayController {
  constructor(private gatewayService: GatewayService) {}

  @Post('initialize')
  @ApiOperation({ summary: 'Initialize a payment' })
  @ApiHeader({ name: 'x-api-key', required: true })
  async initialize(@Headers('x-api-key') apiKey: string, @Body() body: any) {
    const merchant = await this.gatewayService.validateApiKey(apiKey);
    return this.gatewayService.createPayment(
      merchant.id,
      body.amount,
      body.currency || 'ETB',
      body.reference || `PAY-${Date.now()}`,
      body.metadata
    );
  }

  @Get('verify/:reference')
  @ApiOperation({ summary: 'Verify a payment' })
  async verify(@Param('reference') reference: string) {
    return this.gatewayService.verifyPayment(reference);
  }
}
