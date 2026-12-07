
"use client"

import { useState } from "react"
import { FavoritesToolbar } from "@/modules/user/favorites/components/molecules/FavoritesToolbar"
import { FavoritesGrid } from "@/modules/user/favorites/components/organisms/FavoritesGrid"
import { useFavorites } from "@/modules/user/favorites/hooks/useFavorites"
import type { FavoritesFilter } from "@/modules/user/types/types"

function FavoritesView() {
  const { favorites, remove } = useFavorites()
  const [filter, setFilter] = useState<FavoritesFilter>("all")

  const visible =
    filter === "all" ? favorites : favorites.filter((property) => property.type === filter)

  return (
    <>
      <FavoritesToolbar filter={filter} onFilterChange={setFilter} count={visible.length} />
      <FavoritesGrid properties={visible} onRemove={remove} />
    </>
  )
}

export { FavoritesView }