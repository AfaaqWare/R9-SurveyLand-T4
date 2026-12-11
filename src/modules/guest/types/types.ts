import { StaticImageData } from "next/image";

// Home page types
export type CategoryId = "buy" | "rent" | "commercial" | "projects";

export interface SearchFilters {
  category: CategoryId;
  categoryLabel: string;
  location: string;
  type: string;
  budget: string;
}

export interface RealEstateHeroProps {
  /** Optional callback for parent integration or Next.js router navigation */
  onSearchSubmit?: (filters: SearchFilters) => void;
  /** Optional override for the hero background image */
  heroImageUrl?: string;
}

export type FilterType = {
  activeTab: CategoryId;
  locationQuery: string;
  propertyType: string;
  budget: string;
};

// About page types
export interface AboutStatCardProps {
  value: string;
  label: string;
  className?: string;
}


export type Project = {
  id: number;
  title: string;
  price: number;
  currency: string;
  location: string;
  status: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: string;
  image: StaticImageData;
};