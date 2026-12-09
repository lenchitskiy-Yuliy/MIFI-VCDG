interface SearchFormProps {
  value: string;
  error: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onReset: () => void;
}

export function SearchForm({ value, error, onChange, onSubmit, onReset }: SearchFormProps) {
  return (
    <form
      role="search"
      className="mb-6"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <label htmlFor="title-search" className="mb-2 block text-sm font-medium">
        Название товара
      </label>
      <div className="flex flex-wrap gap-2">
        <input
          id="title-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'search-error' : undefined}
          placeholder="Найти по названию"
          className="h-8 min-w-0 flex-auto rounded-md border border-control px-3 hover:border-primary aria-invalid:border-red-600 sm:max-w-md"
        />
        <button className="h-8 rounded-md bg-link px-4 text-white hover:bg-blue-800">Найти</button>
        <button
          type="button"
          onClick={onReset}
          className="h-8 rounded-md border border-control px-3 hover:border-primary hover:text-link"
        >
          Сбросить
        </button>
      </div>
      {error && (
        <p id="search-error" role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </form>
  );
}
