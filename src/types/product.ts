export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  isFavorite?: boolean;
  favorite?: boolean;
}

export function isFavoriteProduct(p: Product): boolean {
  return p.isFavorite === true || p.favorite === true;
}
