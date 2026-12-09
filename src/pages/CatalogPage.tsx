import { Page } from '../shared/Page';
import { ProductList } from '../components/ProductList';
import { RequestState } from '../components/RequestState';
import { SearchForm } from '../components/SearchForm';
import type { VMCatalog } from '../model/catalog';
import type { VMSearch } from '../model/search';
import type { LoadStatus } from '../types';

interface CatalogPageProps {
  model: VMCatalog;
  status: LoadStatus;
  search: VMSearch;
  onSearchChange: (search: VMSearch) => void;
  onToggle: (id: number) => void;
}

export function CatalogPage({
  model,
  status,
  search,
  onSearchChange,
  onToggle,
}: CatalogPageProps) {
  const products = model.results(search.query);
  return (
    <Page title="Каталог товаров">
      <SearchForm
        value={search.draft}
        error={search.error}
        onChange={(value) => onSearchChange(search.edit(value))}
        onSubmit={() => onSearchChange(search.submit())}
        onReset={() => onSearchChange(search.reset())}
      />
      {status !== 'ready' ? (
        <RequestState status={status} />
      ) : products.length > 0 ? (
        <ProductList products={products} favoriteIds={model.favoriteIds} onToggle={onToggle} />
      ) : (
        <p role="status">Ничего не найдено</p>
      )}
    </Page>
  );
}
