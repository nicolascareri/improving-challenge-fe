import type { Product } from '../types/product';

export interface ProductQuery {
  search?: string;
  orderBy?: string;
  asc?: boolean;
}

export interface CatalogSnapshot {
  products: Product[];
  favoritesCount: number;
}

function isRecord(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null;
}

function parseProductRow(x: unknown): Product {
  if (!isRecord(x)) throw new Error('Producto inválido');
  if (typeof x.id !== 'string' || typeof x.name !== 'string') {
    throw new Error('Producto inválido');
  }
  if (typeof x.description !== 'string' || typeof x.category !== 'string') {
    throw new Error('Producto inválido');
  }
  if (typeof x.price !== 'number' || Number.isNaN(x.price)) {
    throw new Error('Producto inválido');
  }
  return {
    id: x.id,
    name: x.name,
    description: x.description,
    category: x.category,
    price: x.price,
    isFavorite: typeof x.isFavorite === 'boolean' ? x.isFavorite : undefined,
    favorite: typeof x.favorite === 'boolean' ? x.favorite : undefined,
  };
}

function parseProductList(data: unknown): Product[] {
  if (!Array.isArray(data)) throw new Error('Respuesta inválida');
  return data.map(parseProductRow);
}

async function parseJson(res: Response): Promise<unknown> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<unknown>;
}

export function getProducts(
  { search, orderBy, asc }: ProductQuery,
  signal?: AbortSignal
): Promise<Product[]> {
  const params = new URLSearchParams();
  const q = search?.trim();
  if (q) params.set('search', q);
  params.set('orderBy', orderBy ?? 'name');
  params.set('asc', String(asc !== false));
  return fetch(`/products?${params}`, { signal }).then(parseJson).then(parseProductList);
}

export function getFavorites(signal?: AbortSignal): Promise<Product[]> {
  return fetch('/products/favorites', { signal }).then(parseJson).then(parseProductList);
}

export async function loadCatalog(
  query: ProductQuery,
  signal?: AbortSignal
): Promise<CatalogSnapshot> {
  const [products, favorites] = await Promise.all([
    getProducts(query, signal),
    getFavorites(signal),
  ]);
  return { products, favoritesCount: favorites.length };
}

export function toggleFavorite(productId: string): Promise<Product> {
  return fetch(`/products/favorites/${encodeURIComponent(productId)}`, {
    method: 'POST',
  })
    .then(parseJson)
    .then(parseProductRow);
}
