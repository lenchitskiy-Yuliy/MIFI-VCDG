import type { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductListProps {
  products: readonly Product[];
  favoriteIds: ReadonlySet<number>;
  onToggle: (id: number) => void;
}

export function ProductList({ products, favoriteIds, onToggle }: ProductListProps) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <li key={product.id} className="min-w-0">
          <ProductCard
            product={product}
            favorite={favoriteIds.has(product.id)}
            onToggle={onToggle}
          />
        </li>
      ))}
    </ul>
  );
}
