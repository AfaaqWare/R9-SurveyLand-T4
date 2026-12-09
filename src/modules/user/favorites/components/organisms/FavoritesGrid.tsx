import { PropertyCard } from "@/shared/components/molecules/PropertyCard"
import type { FavoritesGridProps } from "@/modules/user/types/types"

function FavoritesGrid({ properties, onRemove }: FavoritesGridProps) {
  return (
    <ul className="grid gap-(--space-xl) sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property) => (
        <li key={property.id}>
          <PropertyCard
            property={property}
            href={`/properties/${property.id}`}
            onFavoriteToggle={onRemove}
          />
        </li>
      ))}
    </ul>
  )
}

export { FavoritesGrid }