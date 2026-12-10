// Home page types
import { ElementType } from "react";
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

export type SearchPropType = {
  onSearchSubmit?: (filters: SearchFilters) => void;
  filters: FilterType;
  setFilters: React.Dispatch<React.SetStateAction<FilterType>>;
};

export interface CategoryTab {
  readonly id: CategoryId;
  readonly label: string;
}

export type UserJourneyKey = "choosingProperty" | "inspection" | "contracts" 
export interface UserJourneyType {
  id:number;
  key: UserJourneyKey;
  icon:ElementType;
}
