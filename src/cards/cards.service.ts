import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Card, CardDocument } from './schemas/card.schema';

@Injectable()
export class CardsService {
  constructor(@InjectModel(Card.name) private cardModel: Model<CardDocument>) {}

  async saveCard(userId: string, authCode: string, cardInfo: any) {
    const card = new this.cardModel({
      userId,
      authCode,
      cardType: cardInfo.brand,
      last4: cardInfo.last4,
      expMonth: cardInfo.exp_month,
      expYear: cardInfo.exp_year,
      bank: cardInfo.bank,
    });
    return card.save();
  }

  async getUserCards(userId: string) {
    return this.cardModel.find({ userId }).lean();
  }
}