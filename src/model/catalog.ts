import type { Product } from '../types';

export class VMCatalog {
  constructor(
    readonly products: readonly Product[] = [],
    readonly favoriteIds: ReadonlySet<number> = new Set(),
  ) {}

  withProducts(products: Product[]) {
    return new VMCatalog(products, this.favoriteIds);
  }

  toggleFavorite(id: number) {
    const ids = new Set(this.favoriteIds);
    if (ids.has(id)) ids.delete(id);
    else ids.add(id);
    return new VMCatalog(this.products, ids);
  }

  results(query: string) {
    return this.products.filter((product) => product.title.toLowerCase().includes(query));
  }

  get favorites() {
    return this.products.filter((product) => this.favoriteIds.has(product.id));
  }

  findProduct(id: string | undefined) {
    return this.products.find((product) => String(product.id) === id);
  }
}
