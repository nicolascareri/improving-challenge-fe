export const SORT_PRESETS = {
  name_asc: { orderBy: 'name' as const, asc: true as const, label: 'Nombre (A–Z)' },
  name_desc: { orderBy: 'name' as const, asc: false as const, label: 'Nombre (Z–A)' },
  price_asc: { orderBy: 'price' as const, asc: true as const, label: 'Precio: menor a mayor' },
  price_desc: { orderBy: 'price' as const, asc: false as const, label: 'Precio: mayor a menor' },
} as const;

export type SortKey = keyof typeof SORT_PRESETS;

export const SORT_KEYS = Object.keys(SORT_PRESETS) as SortKey[];

export function isSortKey(v: string): v is SortKey {
  return v in SORT_PRESETS;
}
