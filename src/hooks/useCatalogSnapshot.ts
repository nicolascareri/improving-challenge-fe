import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { loadCatalog, type CatalogSnapshot } from '../api/productsApi';
import {
  catalogCacheKey,
  errorMessage,
  filterByCategory,
  isAbortError,
  rememberCatalogSnapshot,
  uniqueSortedCategories,
} from '../utils/catalogUtils';
import { SORT_PRESETS, type SortKey } from '../constants/sortPresets';
import type { Product } from '../types/product';

export interface UseCatalogSnapshotResult {
  favoritesCount: number;
  loading: boolean;
  error: string | null;
  setCatalogError: (message: string | null) => void;
  categories: string[];
  visibleProducts: Product[];
  refreshCatalog: () => Promise<CatalogSnapshot>;
  applySnapshot: (snapshot: CatalogSnapshot) => void;
}

export function useCatalogSnapshot(
  debouncedSearch: string,
  sortKey: SortKey,
  category: string
): UseCatalogSnapshotResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cacheRef = useRef(new Map<string, CatalogSnapshot>());

  const applySnapshot = useCallback((snapshot: CatalogSnapshot) => {
    setProducts(snapshot.products);
    setFavoritesCount(snapshot.favoritesCount);
  }, []);

  useEffect(() => {
    const { orderBy, asc } = SORT_PRESETS[sortKey];
    const key = catalogCacheKey(debouncedSearch, orderBy, asc);
    const cached = cacheRef.current.get(key);

    if (cached) {
      applySnapshot(cached);
      setLoading(false);
      setError(null);
      return;
    }

    const ac = new AbortController();
    void (async () => {
      setLoading(true);
      setError(null);
      try {
        const snapshot = await loadCatalog(
          { search: debouncedSearch, orderBy, asc },
          ac.signal
        );
        if (ac.signal.aborted) return;
        rememberCatalogSnapshot(cacheRef.current, key, snapshot);
        applySnapshot(snapshot);
      } catch (e: unknown) {
        if (isAbortError(e)) return;
        setError(errorMessage(e, 'Error al cargar productos'));
        setProducts([]);
      } finally {
        if (!ac.signal.aborted) setLoading(false);
      }
    })();

    return () => ac.abort();
  }, [debouncedSearch, sortKey, applySnapshot]);

  const refreshCatalog = useCallback(async () => {
    const { orderBy, asc } = SORT_PRESETS[sortKey];
    const key = catalogCacheKey(debouncedSearch, orderBy, asc);
    const snapshot = await loadCatalog({ search: debouncedSearch, orderBy, asc });
    rememberCatalogSnapshot(cacheRef.current, key, snapshot);
    return snapshot;
  }, [debouncedSearch, sortKey]);

  const categories = useMemo(
    () => uniqueSortedCategories(products),
    [products]
  );

  const visibleProducts = useMemo(
    () => filterByCategory(products, category),
    [products, category]
  );

  return {
    favoritesCount,
    loading,
    error,
    setCatalogError: setError,
    categories,
    visibleProducts,
    refreshCatalog,
    applySnapshot,
  };
}
