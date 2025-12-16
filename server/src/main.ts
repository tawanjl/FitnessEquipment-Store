import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
// const app = await NestFactory.create(AppModule);
const app = await NestFactory.create<NestExpressApplication>(AppModule);
app.useStaticAssets(join(__dirname, '../uploads'), {
    prefix: '/uploads',
  });
app.enableCors();
// app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
app.useGlobalPipes(
    new ValidationPipe({
      transform: true, // ✅ สำคัญ: เปิดให้ class-transformer ทำงาน
      whitelist: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
await app.listen(process.env.PORT || 4000);
}
bootstrap();