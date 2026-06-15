import { Controller, Get, Post, Body, UseGuards, Request, Param } from '@nestjs/common';
import { WalletsService } from './wallets.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('wallets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('wallets')
export class WalletsController {
  constructor(private walletsService: WalletsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all wallets for current user' })
  async findAll(@Request() req) {
    return this.walletsService.findAllByUser(req.user.userId);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new wallet' })
  async create(@Request() req, @Body() body: { currency: string }) {
    return this.walletsService.create(req.user.userId, body.currency);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get wallet by ID' })
  async findOne(@Param('id') id: string) {
    return this.walletsService.findOne(id);
  }
}
