import type { ChangeEvent } from 'react';
import {
  isSortKey,
  SORT_KEYS,
  SORT_PRESETS,
  type SortKey,
} from '../../constants/sortPresets';

export interface ProductFiltersProps {
  search: string;
  category: string;
  categories: string[];
  sortKey: SortKey;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortKeyChange: (value: SortKey) => void;
}

export function ProductFilters({
  search,
  category,
  categories,
  sortKey,
  onSearchChange,
  onCategoryChange,
  onSortKeyChange,
}: ProductFiltersProps) {
  const onSortChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    const v = e.target.value;
    if (isSortKey(v)) onSortKeyChange(v);
  };

  return (
    <section
      className="mb-8 rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-sm sm:p-6"
      aria-label="Filtros del catálogo"
    >
      <div className="mb-4 flex items-center gap-2 border-b border-neutral-100 pb-3">
        <span
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-sm text-blue-700"
          aria-hidden
        >
          ⚙
        </span>
        <h2 className="m-0 text-sm font-semibold text-neutral-800">
          Buscar y ordenar
        </h2>
      </div>
      <div className="flex flex-wrap gap-5">
        <label className="control-field">
          <span>Buscar</span>
          <input
            type="search"
            className="control-input"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Nombre o descripción"
            autoComplete="off"
          />
        </label>
        <label className="control-field">
          <span>Categoría</span>
          <select
            className="control-input cursor-pointer"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="">Todas</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="control-field">
          <span>Orden</span>
          <select
            className="control-input cursor-pointer"
            value={sortKey}
            onChange={onSortChange}
          >
            {SORT_KEYS.map((key) => (
              <option key={key} value={key}>
                {SORT_PRESETS[key].label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}
