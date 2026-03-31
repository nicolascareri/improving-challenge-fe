import {
  useCallback,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import type { Product } from '../types/product';

export interface UseProductSelectionResult {
  selectedProduct: Product | null;
  openProduct: (p: Product) => void;
  closeProduct: () => void;
  setSelectedProduct: Dispatch<SetStateAction<Product | null>>;
}

export function useProductSelection(): UseProductSelectionResult {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openProduct = useCallback((p: Product) => setSelectedProduct(p), []);
  const closeProduct = useCallback(() => setSelectedProduct(null), []);

  return {
    selectedProduct,
    openProduct,
    closeProduct,
    setSelectedProduct,
  };
}
