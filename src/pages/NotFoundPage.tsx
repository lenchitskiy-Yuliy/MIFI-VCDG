import { Page } from '../shared/Page';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <Page title="Маршрут не найден">
      <Link to="/" className="text-link hover:underline">
        В каталог
      </Link>
    </Page>
  );
}
