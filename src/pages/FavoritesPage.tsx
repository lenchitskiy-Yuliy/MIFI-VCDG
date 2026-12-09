import { Page } from '../shared/Page';
import { ProductList } from '../components/ProductList';
import type { VMCatalog } from '../model/catalog';

interface FavoritesPageProps {
  model: VMCatalog;
  onToggle: (id: number) => void;
}

export function FavoritesPage({ model, onToggle }: FavoritesPageProps) {
  return (
    <Page title="Избранное">
      {model.favoriteIds.size === 0 ? (
        <p>В избранном пока ничего нет</p>
      ) : (
        <ProductList
          products={model.favorites}
          favoriteIds={model.favoriteIds}
          onToggle={onToggle}
        />
      )}
    </Page>
  );
}
