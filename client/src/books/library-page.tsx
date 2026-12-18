import { AddBookForm } from "./add-book-form";
import { BookList } from "./book-list";
import { useLibraryViewModel } from "./use-library-view-model";

export function LibraryPage() {
  const vm = useLibraryViewModel();

  return (
    <main className="library">
      <header className="library__header">
        <h1>Моя библиотека</h1>
        <div className="book-stack" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </header>
      <div className="library__content">
        <AddBookForm vm={vm.addBookForm} />
        <BookList vm={vm.bookList} canRetry={!vm.addBookForm.isSubmitting} />
      </div>
    </main>
  );
}
