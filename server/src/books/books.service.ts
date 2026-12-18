import { Injectable } from '@nestjs/common';

export interface Book {
  id: number;
  title: string;
}

@Injectable()
export class BooksService {
  private readonly books: Book[] = [];

  findAll(): Book[] {
    return [...this.books];
  }

  create(title: string): Book {
    const book = { id: this.books.length + 1, title };
    this.books.push(book);
    return book;
  }
}
