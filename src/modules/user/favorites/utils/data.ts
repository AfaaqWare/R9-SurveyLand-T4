import type { FavoritesFilter } from "@/modules/user/types/types"

export const FAVORITES_FILTERS = [
  "all",
  "apartment",
  "villa",
  "office",
] as const satisfies readonly FavoritesFilter[]