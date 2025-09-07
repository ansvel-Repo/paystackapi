import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { VerifyPaymentDto } from './dto/verify-payment.dto';
import { ApiKeyGuard } from '../auth/api-key.guard';

@Controller('payment')
@UseGuards(ApiKeyGuard) // Protect all routes in this controller
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('verify')
  async verifyTransaction(@Body() verifyPaymentDto: VerifyPaymentDto) {
    return this.paymentService.verifyTransaction(verifyPaymentDto.reference);
  }
}