import type { PropertyType } from "@/shared/types/types"

// FilterChips
export type FilterOption<T extends string> = {
  value: T
  label: string
}

export type FilterChipsProps<T extends string> = {
  options: readonly FilterOption<T>[]
  value: T
  onValueChange: (value: T) => void
  label: string
  className?: string
}

// Favorites page
export type FavoritesFilter = "all" | PropertyType

export type FavoritesToolbarProps = {
  filter: FavoritesFilter
  onFilterChange: (filter: FavoritesFilter) => void
  count: number
}