import { mkdirSync } from 'fs';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const uploadsDirectory = join(process.cwd(), 'uploads');

  mkdirSync(uploadsDirectory, { recursive: true });

  app.setGlobalPrefix('api');
  app.useStaticAssets(uploadsDirectory, {
    prefix: '/uploads/',
  });
  app.enableCors({
    origin:
      process.env.FRONTEND_ORIGIN ??
      `http://localhost:${process.env.FRONTEND_PORT ?? '3001'}`,
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}
void bootstrap();
