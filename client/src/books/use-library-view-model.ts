import { useEffect, useState } from 'react';
import { createBook, fetchBooks, type Book } from './books-api';

export type LoadStatus = 'loading' | 'ready' | 'error';

export function useLibraryViewModel() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loadStatus, setLoadStatus] = useState<LoadStatus>('loading');
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [query, setQuery] = useState('');
  const [title, setTitle] = useState('');
  const [titleError, setTitleError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    void fetchBooks(controller.signal).then(
      result => {
        if (controller.signal.aborted) return;

        setBooks(result);
        setLoadStatus('ready');
      },
      () => {
        if (!controller.signal.aborted) setLoadStatus('error');
      },
    );

    return () => controller.abort();
  }, [loadAttempt]);

  function retryLoad() {
    if (loadStatus === 'loading' || isSubmitting) return;

    setLoadStatus('loading');
    setLoadAttempt(attempt => attempt + 1);
  }

  function changeTitle(value: string) {
    setTitle(value);
    setTitleError('');
    setSubmitError('');
  }

  async function addBook() {
    if (isSubmitting || loadStatus === 'loading') return;

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setTitleError('Введите название книги.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const book = await createBook(trimmedTitle);
      setBooks(current => [...current, book]);
      setTitle('');
    } catch {
      setSubmitError('Не удалось добавить книгу. Попробуйте ещё раз.');
    } finally {
      setIsSubmitting(false);
    }
  }

  const searchTerm = query.trim().toLocaleLowerCase('ru');
  const visibleBooks = books.filter(book =>
    book.title.toLocaleLowerCase('ru').includes(searchTerm),
  );

  return {
    addBook,
    bookCount: books.length,
    changeTitle,
    isSubmitting,
    loadStatus,
    query,
    retryLoad,
    searchTerm,
    setQuery,
    submitError,
    title,
    titleError,
    visibleBooks,
  };
}
