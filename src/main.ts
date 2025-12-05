import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { envConfig } from './config';

async function bootstrap() {
  const logger = new Logger('Main-Gateway');
  const app = await NestFactory.create(AppModule);
  await app.listen(envConfig.PORT || 3000);
  logger.log(`Application is running on PORT: ${envConfig.PORT}`);
}
bootstrap();
