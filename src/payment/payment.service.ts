import { Injectable, HttpService, InternalServerErrorException, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';

@Injectable()
export class PaymentService {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}
async chargeSavedCard(authCode: string, email: string, amountKobo: number) {
  const response = await firstValueFrom(
    this.httpService.post('https://api.paystack.co/transaction/charge_authorization', {
      email,
      amount: amountKobo,
      authorization_code: authCode,
    })
  );
  return response.data;
}
  async verifyTransaction(reference: string): Promise<any> {
    try {
      const response = await firstValueFrom(
        this.httpService.get(
          `https://api.paystack.co/transaction/verify/${reference}`,
          {
            headers: {
              Authorization: `Bearer ${this.configService.get<string>('PAYSTACK_SECRET_KEY')}`,
            },
          },
        ),
      );
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError;
      console.error('Paystack Verification Error:', axiosError.response?.data);
      
      if (axiosError.response?.status === 404) {
          throw new BadRequestException('Transaction reference not found.');
      }
      
      throw new InternalServerErrorException('Payment verification failed with the provider.');
    }
  }
}