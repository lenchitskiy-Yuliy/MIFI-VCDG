import { useEffect, useState } from "react";
import { fetchBooks, type Book } from "./books-api";

type LoadStatus = "loading" | "ready" | "error";

export function useBookListViewModel() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loadStatus, setLoadStatus] = useState<LoadStatus>("loading");
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetchBooks(controller.signal).then(
      (result) => {
        if (controller.signal.aborted) return;

        setBooks(result);
        setLoadStatus("ready");
      },
      () => {
        if (!controller.signal.aborted) setLoadStatus("error");
      },
    );

    return () => controller.abort();
  }, [loadAttempt]);

  function retryLoad() {
    if (loadStatus !== "error") return;

    setLoadStatus("loading");
    setLoadAttempt((attempt) => attempt + 1);
  }

  function appendBook(book: Book) {
    setBooks((current) => [...current, book]);
    setQuery("");
  }

  const searchTerm = query.trim().toLocaleLowerCase("ru");
  const visibleBooks = books.filter((book) =>
    book.title.toLocaleLowerCase("ru").includes(searchTerm),
  );

  return {
    books: visibleBooks,
    bookCount: books.length,
    loadStatus,
    query,
    isSearching: Boolean(searchTerm),
    setQuery,
    retryLoad,
    appendBook,
  };
}

export type BookListViewModel = ReturnType<typeof useBookListViewModel>;
