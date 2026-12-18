import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { BooksModule } from './books/books.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(BooksModule);
  await app.listen(3000);
}

void bootstrap();
