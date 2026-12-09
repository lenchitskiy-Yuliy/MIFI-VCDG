import { useEffect, useState } from 'react';

import { App } from './app/App';
import { VMCatalog } from './model/catalog';
import type { Product } from './types';
import type { LoadStatus, ProductsResponse } from './types';

function isProduct(value: unknown): value is Product {
  return typeof value === 'object' && value !== null
    && 'id' in value && typeof value.id === 'number' && Number.isSafeInteger(value.id)
    && 'title' in value && typeof value.title === 'string'
    && 'category' in value && typeof value.category === 'string'
    && 'price' in value && typeof value.price === 'number' && Number.isFinite(value.price);
}

function isProductsResponse(value: unknown): value is ProductsResponse {
  return typeof value === 'object' && value !== null
    && 'products' in value && Array.isArray(value.products) && value.products.every(isProduct);
}

export default function CatalogApplication() {
  const [model, setModel] = useState(() => new VMCatalog());
  const [status, setStatus] = useState<LoadStatus>('loading');

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30', {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(String(response.status));
        const data: unknown = await response.json();
        if (!isProductsResponse(data)) throw new Error('Некорректный ответ каталога');
        if (controller.signal.aborted) return;
        setModel((current) => current.withProducts(data.products));
        setStatus('ready');
      } catch {
        if (!controller.signal.aborted) setStatus('error');
      }
    }

    void loadProducts();
    return () => controller.abort();
  }, []);

  function toggleFavorite(id: number) {
    setModel((current) => current.toggleFavorite(id));
  }

  return <App model={model} status={status} onToggle={toggleFavorite} />;
}
