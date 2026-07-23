import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Aktifkan CORS agar frontend Vue.js (port berbeda) bisa mengakses API
  app.enableCors({
    origin: '*',
  });

  // Validasi otomatis untuk semua DTO
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Backend berjalan di http://localhost:${port}`);
}
bootstrap();
