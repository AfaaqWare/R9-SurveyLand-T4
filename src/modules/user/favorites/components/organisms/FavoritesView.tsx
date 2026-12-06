"use client"

import { useState } from "react"
import { FavoritesToolbar } from "@/modules/user/favorites/components/molecules/FavoritesToolbar"
import type { FavoritesFilter } from "@/modules/user/types/types"

function FavoritesView() {
  const [filter, setFilter] = useState<FavoritesFilter>("all")
  
  return <FavoritesToolbar filter={filter} onFilterChange={setFilter} count={0} />
}

export { FavoritesView }