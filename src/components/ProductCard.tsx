import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  favorite: boolean;
  onToggle: (id: number) => void;
}

export function ProductCard({ product, favorite, onToggle }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col items-start rounded-lg border border-divider bg-white p-5">
      <p className="mb-2 break-all text-sm text-secondary">{product.category}</p>
      <h2 className="mb-4 text-base font-bold leading-6 wrap-anywhere">
        <Link className="hover:text-link hover:underline" to={`/products/${product.id}`}>
          {product.title}
        </Link>
      </h2>
      <p className="mt-auto mb-4 text-sm text-secondary">
        Цена <strong className="ml-1 text-base text-ink">{product.price}</strong>
      </p>
      <button
        type="button"
        onClick={() => onToggle(product.id)}
        className="min-h-8 rounded-md border border-control px-3 text-sm hover:border-primary hover:text-link"
      >
        {favorite ? 'Удалить из избранного' : 'В избранное'}
      </button>
    </article>
  );
}
