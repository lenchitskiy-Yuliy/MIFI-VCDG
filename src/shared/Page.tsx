import type { ReactNode } from 'react';

interface PageProps {
  title: string;
  children: ReactNode;
}

export function Page({ title, children }: PageProps) {
  return (
    <section className="min-w-0 rounded-lg border border-divider bg-white">
      <header className="border-b border-divider px-4 py-3 sm:px-6">
        <h1 className="text-2xl leading-8 font-bold wrap-anywhere">{title}</h1>
      </header>
      <div className="p-4 sm:p-6">{children}</div>
    </section>
  );
}
