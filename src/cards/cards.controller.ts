import { Controller, Get, Post, Body, Req, UseGuards } from '@nestjs/common';
import { CardsService } from './cards.service';
import { ApiKeyGuard } from '../auth/api-key.guard';

@Controller('cards')
@UseGuards(ApiKeyGuard)
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Get()
  async getUserCards(@Req() req) {
    const userId = req.user?.id || req.headers['x-user-id']; // adjust to your auth
    return this.cardsService.getUserCards(userId);
  }

  @Post()
  async saveCard(@Req() req, @Body() body: any) {
    const userId = req.user?.id || req.headers['x-user-id'];
    const { authCode, cardInfo } = body;
    return this.cardsService.saveCard(userId, authCode, cardInfo);
  }
}