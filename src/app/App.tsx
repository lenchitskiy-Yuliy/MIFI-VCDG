import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Navigation } from '../components/Navigation';
import type { VMCatalog } from '../model/catalog';
import { VMSearch } from '../model/search';
import { CatalogPage } from '../pages/CatalogPage';
import { FavoritesPage } from '../pages/FavoritesPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ProductPage } from '../pages/ProductPage';
import type { LoadStatus } from '../types';

interface AppProps {
  model: VMCatalog;
  status: LoadStatus;
  onToggle: (id: number) => void;
}

export function App({ model, status, onToggle }: AppProps) {
  const [search, setSearch] = useState(() => new VMSearch());

  return (
    <>
      <Navigation count={model.favoriteIds.size} />
      <main className="mx-auto max-w-[1440px] p-3 sm:p-6">
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                model={model}
                status={status}
                search={search}
                onSearchChange={setSearch}
                onToggle={onToggle}
              />
            }
          />
          <Route
            path="/favorites"
            element={<FavoritesPage model={model} onToggle={onToggle} />}
          />
          <Route path="/products/:id" element={<ProductPage model={model} status={status} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}
