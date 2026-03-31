import { createContext, useContext, type ReactNode } from 'react';
import type { SortKey } from '../constants/sortPresets';
import { useCatalogFavorites } from '../hooks/useCatalogFavorites';
import { useCatalogFilters } from '../hooks/useCatalogFilters';
import { useCatalogSnapshot } from '../hooks/useCatalogSnapshot';
import { useProductSelection } from '../hooks/useProductSelection';
import type { Product } from '../types/product';

export interface UseProductCatalogResult {
  search: string;
  setSearch: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
  sortKey: SortKey;
  setSortKey: (v: SortKey) => void;
  visibleProducts: Product[];
  categories: string[];
  favoritesCount: number;
  loading: boolean;
  error: string | null;
  selectedProduct: Product | null;
  openProduct: (p: Product) => void;
  closeProduct: () => void;
  favoriteBusyId: string | null;
  toggleFavoriteForProduct: (productId: string) => Promise<void>;
}

const ProductCatalogContext = createContext<UseProductCatalogResult | null>(
  null
);

export function ProductCatalogProvider({ children }: { children: ReactNode }) {
  const filters = useCatalogFilters();
  const selection = useProductSelection();

  const snapshot = useCatalogSnapshot(
    filters.debouncedSearch,
    filters.sortKey,
    filters.category
  );

  const favorites = useCatalogFavorites({
    refreshCatalog: snapshot.refreshCatalog,
    applySnapshot: snapshot.applySnapshot,
    setCatalogError: snapshot.setCatalogError,
    setSelectedProduct: selection.setSelectedProduct,
  });

  const value: UseProductCatalogResult = {
    search: filters.search,
    setSearch: filters.setSearch,
    category: filters.category,
    setCategory: filters.setCategory,
    sortKey: filters.sortKey,
    setSortKey: filters.setSortKey,
    visibleProducts: snapshot.visibleProducts,
    categories: snapshot.categories,
    favoritesCount: snapshot.favoritesCount,
    loading: snapshot.loading,
    error: snapshot.error,
    selectedProduct: selection.selectedProduct,
    openProduct: selection.openProduct,
    closeProduct: selection.closeProduct,
    favoriteBusyId: favorites.favoriteBusyId,
    toggleFavoriteForProduct: favorites.toggleFavoriteForProduct,
  };

  return (
    <ProductCatalogContext.Provider value={value}>
      {children}
    </ProductCatalogContext.Provider>
  );
}

export function useProductCatalog(): UseProductCatalogResult {
  const ctx = useContext(ProductCatalogContext);
  if (ctx == null) {
    throw new Error(
      'useProductCatalog debe usarse dentro de ProductCatalogProvider'
    );
  }
  return ctx;
}
