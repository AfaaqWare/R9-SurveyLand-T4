
import type { ReactNode } from "react"
import type { ComponentProps, ComponentType, SVGProps } from "react"

export interface NavItem {
  id: number;
  title: string;
  link: string;
}
export type TextElement = "p" | "span" | "div"

// Property
export type PropertyType = "apartment" | "villa" | "office"



export type PricePeriod = "sale" | "monthly" | "yearly"

export type Property = {
  id: string
  title: string
  type: PropertyType
  imageUrl: string
  location: { area: string; city: string }
  price: number
  pricePeriod: PricePeriod
  bedrooms: number
  bathrooms: number
  areaSqm: number
  isVerified: boolean
  isFavorite: boolean
}

// PropertyCard
export type PropertyCardProps = Omit<ComponentProps<"div">, "children"| "property"> & {
  property: Property
  href: string
  onFavoriteToggle?: (propertyId: string) => void
  imageSizes?: string
}

export type PropertySpecProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  label: string
}


// EmptyState
export type EmptyStateVariant = "default" | "bordered"

export type EmptyStateProps = {
  variant?: EmptyStateVariant
  icon?: ComponentType<SVGProps<SVGSVGElement>>
  title?: string
  message?: string
  action?: ReactNode
  className?: string
}