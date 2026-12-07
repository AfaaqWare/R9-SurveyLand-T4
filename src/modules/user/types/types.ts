import type {Property, PropertyType } from "@/shared/types/types"

// Favorites page
export type FavoritesFilter = "all" | PropertyType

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



export type FavoritesToolbarProps = {
  filter: FavoritesFilter
  onFilterChange: (filter: FavoritesFilter) => void
  count: number
}

// FavoritesGrid
export type FavoritesGridProps = {
  properties: Property[]
  onRemove: (propertyId: string) => void
}

// useFavorites
export type UseFavoritesResult = {
  favorites: Property[]
  remove: (propertyId: string) => void
}