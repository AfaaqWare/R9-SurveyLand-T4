
"use client"

import { useState } from "react"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { EmptyState } from "@/core/ui-states"
import { Button } from "@/shared/components/ui/button"
import { HeartIcon, SearchAlertIcon } from "@/assets/icons/icons"
import { FavoritesToolbar } from "@/modules/user/favorites/components/molecules/FavoritesToolbar"
import { FavoritesGrid } from "@/modules/user/favorites/components/organisms/FavoritesGrid"
import { useFavorites } from "@/modules/user/favorites/hooks/useFavorites"
import type { FavoritesFilter } from "@/modules/user/types/types"

function FavoritesView() {
  const t = useTranslations("favorites")
  const { favorites, remove } = useFavorites()
  const [filter, setFilter] = useState<FavoritesFilter>("all")

  if (favorites.length === 0) {
    return (
      <EmptyState
        variant="bordered"
        icon={HeartIcon}
        title={t("empty.title")}
        message={t("empty.description")}
        action={
          <Button nativeButton={false} render={<Link href="/" />}>
            {t("empty.cta")}
          </Button>
        }
      />
    )
  }

  const visible =
    filter === "all" ? favorites : favorites.filter((property) => property.type === filter)

  return (
    <>
      <FavoritesToolbar filter={filter} onFilterChange={setFilter} count={visible.length} />
      {visible.length > 0 ? (
        <FavoritesGrid properties={visible} onRemove={remove} />
      ) : (
        <EmptyState variant="bordered" icon={SearchAlertIcon} title={t("noResults")} />
      )}
    </>
  )
}

export { FavoritesView }