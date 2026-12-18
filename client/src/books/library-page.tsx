import { AddBookForm } from './add-book-form';
import { BookList } from './book-list';
import { useLibraryViewModel } from './use-library-view-model';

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
        <AddBookForm
          title={vm.title}
          titleError={vm.titleError}
          submitError={vm.submitError}
          isSubmitting={vm.isSubmitting}
          canSubmit={vm.loadStatus !== 'loading'}
          onTitleChange={vm.changeTitle}
          onSubmit={vm.addBook}
        />
        <BookList
          books={vm.visibleBooks}
          bookCount={vm.bookCount}
          loadStatus={vm.loadStatus}
          query={vm.query}
          isSearching={Boolean(vm.searchTerm)}
          canRetry={!vm.isSubmitting}
          onQueryChange={vm.setQuery}
          onRetry={vm.retryLoad}
        />
      </div>
    </main>
  );
}
