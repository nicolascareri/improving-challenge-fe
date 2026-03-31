import { useCallback, useState, type Dispatch, type SetStateAction } from 'react';
import { toggleFavorite, type CatalogSnapshot } from '../api/productsApi';
import { errorMessage } from '../utils/catalogUtils';
import type { Product } from '../types/product';

export interface UseCatalogFavoritesParams {
  refreshCatalog: () => Promise<CatalogSnapshot>;
  applySnapshot: (snapshot: CatalogSnapshot) => void;
  setCatalogError: (message: string | null) => void;
  setSelectedProduct: Dispatch<SetStateAction<Product | null>>;
}

export interface UseCatalogFavoritesResult {
  favoriteBusyId: string | null;
  toggleFavoriteForProduct: (productId: string) => Promise<void>;
}

export function useCatalogFavorites({
  refreshCatalog,
  applySnapshot,
  setCatalogError,
  setSelectedProduct,
}: UseCatalogFavoritesParams): UseCatalogFavoritesResult {
  const [favoriteBusyId, setFavoriteBusyId] = useState<string | null>(null);

  const toggleFavoriteForProduct = useCallback(
    async (productId: string) => {
      setFavoriteBusyId(productId);
      setCatalogError(null);
      try {
        const updated = await toggleFavorite(productId);
        const snapshot = await refreshCatalog();
        applySnapshot(snapshot);
        const { products: list } = snapshot;
        setSelectedProduct((prev) => {
          if (!prev || prev.id !== productId) return prev;
          if (updated.id === productId) return { ...prev, ...updated };
          const fromList = list.find((q) => q.id === productId);
          return fromList ? { ...prev, ...fromList } : prev;
        });
      } catch (e: unknown) {
        setCatalogError(errorMessage(e, 'No se pudo actualizar favoritos'));
      } finally {
        setFavoriteBusyId(null);
      }
    },
    [refreshCatalog, applySnapshot, setCatalogError, setSelectedProduct]
  );

  return { favoriteBusyId, toggleFavoriteForProduct };
}
