import { BadRequestException, Body, Controller, Get, Post } from '@nestjs/common';
import { BooksService, type Book } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Post()
  create(@Body('title') title: unknown): Book {
    if (typeof title !== 'string' || title.trim().length === 0) {
      throw new BadRequestException('title must be a non-empty string');
    }

    return this.booksService.create(title);
  }
}
