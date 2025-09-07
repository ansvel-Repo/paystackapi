import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CardDocument = Card & Document;

@Schema({ timestamps: true })
export class Card {
  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  authCode: string;

  @Prop()
  cardType: string;

  @Prop()
  last4: string;

  @Prop()
  expMonth: string;

  @Prop()
  expYear: string;

  @Prop()
  bank: string;
}

export const CardSchema = SchemaFactory.createForClass(Card);