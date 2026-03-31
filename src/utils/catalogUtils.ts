import type { CatalogSnapshot } from '../api/productsApi';
import type { Product } from '../types/product';

export function isAbortError(e: unknown): boolean {
  return (
    (typeof DOMException !== 'undefined' &&
      e instanceof DOMException &&
      e.name === 'AbortError') ||
    (e instanceof Error && e.name === 'AbortError')
  );
}

export function errorMessage(e: unknown, fallback: string): string {
  return e instanceof Error ? e.message : fallback;
}

export function catalogCacheKey(
  search: string,
  orderBy: string,
  asc: boolean
): string {
  return JSON.stringify({ search, orderBy, asc });
}

const MAX_CACHE = 32;

export function rememberCatalogSnapshot(
  cache: Map<string, CatalogSnapshot>,
  key: string,
  snapshot: CatalogSnapshot
): void {
  cache.set(key, snapshot);
  while (cache.size > MAX_CACHE) {
    const oldest = cache.keys().next().value;
    if (oldest === undefined) break;
    cache.delete(oldest);
  }
}

export function uniqueSortedCategories(products: readonly Product[]): string[] {
  const set = new Set<string>();
  for (const p of products) {
    if (p.category) set.add(p.category);
  }
  return [...set].sort();
}

export function filterByCategory(
  products: readonly Product[],
  category: string
): Product[] {
  if (!category) return [...products];
  return products.filter((p) => p.category === category);
}
