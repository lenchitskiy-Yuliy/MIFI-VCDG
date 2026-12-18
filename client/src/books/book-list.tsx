import type { BookListViewModel } from './use-book-list-view-model';

type BookListProps = {
  vm: BookListViewModel;
  canRetry: boolean;
};

export function BookList({ vm, canRetry }: BookListProps) {
  const { books, bookCount, loadStatus, query, isSearching } = vm;

  return (
    <section className="panel collection" aria-labelledby="collection-heading">
      <div className="collection__header">
        <h2 id="collection-heading">Мои книги</h2>
        {(loadStatus === 'ready' || bookCount > 0) && (
          <span className="collection__count" aria-live="polite">
            {isSearching ? `Найдено: ${books.length} из ${bookCount}` : `Всего: ${bookCount}`}
          </span>
        )}
      </div>
      <label htmlFor="book-search">Поиск по названию</label>
      <input
        id="book-search"
        type="search"
        placeholder="Введите название"
        value={query}
        onChange={event => vm.setQuery(event.target.value)}
      />
      {loadStatus === 'loading' && <p className="list-message" role="status">Загружаем книги…</p>}
      {loadStatus === 'error' && (
        <div className="list-error">
          <p className="error" role="alert">Не удалось загрузить список книг.</p>
          <button type="button" className="button button--secondary" disabled={!canRetry} onClick={vm.retryLoad}>
            Повторить загрузку
          </button>
        </div>
      )}
      {loadStatus === 'ready' && books.length === 0 && (
        <div className="list-message" role="status">
          <p>{bookCount ? 'Книги не найдены' : 'Книг пока нет'}</p>
          <p>{bookCount ? 'Попробуйте изменить запрос.' : 'Добавьте первую книгу в библиотеку.'}</p>
        </div>
      )}
      {books.length > 0 && (
        <ul className="book-list">
          {books.map(book => (
            <li key={book.id} className="book-list__item">
              <span className="book-list__spine" aria-hidden="true" />
              {book.title}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
