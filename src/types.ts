export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
}

export interface ProductsResponse {
  products: Product[];
}

export type LoadStatus = 'loading' | 'ready' | 'error';
