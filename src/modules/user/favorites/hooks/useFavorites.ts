import { useState } from "react"
import { FAVORITES_MOCK } from "@/modules/user/favorites/utils/data"
import type { UseFavoritesResult } from "@/modules/user/types/types"


export function useFavorites(): UseFavoritesResult {
  const [favorites, setFavorites] = useState(FAVORITES_MOCK)

  function remove(propertyId: string) {
    setFavorites((current) => current.filter((property) => property.id !== propertyId))
  }

  return { favorites, remove }
}