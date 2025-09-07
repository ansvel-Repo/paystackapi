// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';

// @Module({
//   imports: [],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable global validation pipe to automatically validate DTOs on all endpoints
  app.useGlobalPipes(new ValidationPipe());

  // Enable CORS to allow requests from your orchestrator
  app.enableCors();

  // Listen on a specific port for this microservice (e.g., 3003)
  await app.listen(3003);
  console.log(`Paystack Adapter is running on: ${await app.getUrl()}`);
}
bootstrap();