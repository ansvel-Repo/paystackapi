import { Module, HttpModule } from '@nestjs/common';
import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';

@Module({
  imports: [
    // HttpModule is required for making external API calls
    HttpModule.register({
      timeout: 10000, // 10-second timeout
      maxRedirects: 5,
    }),
  ],
  controllers: [PaymentController],
  providers: [PaymentService],
})
export class PaymentModule {}