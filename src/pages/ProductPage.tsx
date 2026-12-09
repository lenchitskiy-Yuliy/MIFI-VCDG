import { Link, useParams } from 'react-router-dom';

import type { VMCatalog } from '../model/catalog';
import { RequestState } from '../components/RequestState';
import { Page } from '../shared/Page';
import type { LoadStatus } from '../types';

interface ProductPageProps {
  model: VMCatalog;
  status: LoadStatus;
}

export function ProductPage({ model, status }: ProductPageProps) {
  const { id } = useParams();
  if (status !== 'ready') return <RequestState status={status} />;
  const product = model.findProduct(id);

  return (
    <Page title={product?.title ?? 'Товар не найден'}>
      {product && (
        <dl className="mb-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3">
          <dt className="text-secondary">Категория</dt>
          <dd className="wrap-anywhere">{product.category}</dd>
          <dt className="text-secondary">Цена</dt>
          <dd>{product.price}</dd>
        </dl>
      )}
      <Link to="/" className="text-link hover:underline">
        ← В каталог
      </Link>
    </Page>
  );
}
