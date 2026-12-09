import { NavLink } from 'react-router-dom';

function linkClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'border-b-2 border-primary px-1 py-4 font-medium text-link'
    : 'border-b-2 border-transparent px-1 py-4 text-secondary hover:text-link';
}

export function Navigation({ count }: { count: number }) {
  return (
    <header className="border-b border-divider bg-white">
      <nav
        aria-label="Основная навигация"
        className="mx-auto flex max-w-[1440px] gap-6 px-4 sm:px-6"
      >
        <NavLink end to="/" className={linkClass}>
          Каталог
        </NavLink>
        <NavLink to="/favorites" className={linkClass}>
          Избранное <span className="ml-1 rounded bg-layout px-2 text-sm">{count}</span>
        </NavLink>
      </nav>
    </header>
  );
}
