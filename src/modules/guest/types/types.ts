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

// Terms and Conditions page types
export interface TermItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface TermCardProps {
  number: string;
  title: string;
  description: string;
  className?: string;
}

export interface TermsIntroNoticeProps {
  text: string;
  className?: string;
}

export interface TermsLegalCtaProps {
  title: string;
  subtitle: string;
  buttonLabel: string;
  className?: string;
}
