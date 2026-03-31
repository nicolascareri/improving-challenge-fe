import { useState } from 'react';
import type { SortKey } from '../constants/sortPresets';
import { useDebouncedValue } from './useDebouncedValue';

const SEARCH_DEBOUNCE_MS = 350;

export interface UseCatalogFiltersResult {
  search: string;
  setSearch: (v: string) => void;
  debouncedSearch: string;
  category: string;
  setCategory: (v: string) => void;
  sortKey: SortKey;
  setSortKey: (v: SortKey) => void;
}

export function useCatalogFilters(): UseCatalogFiltersResult {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search, SEARCH_DEBOUNCE_MS);
  const [category, setCategory] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('name_asc');

  return {
    search,
    setSearch,
    debouncedSearch,
    category,
    setCategory,
    sortKey,
    setSortKey,
  };
}
