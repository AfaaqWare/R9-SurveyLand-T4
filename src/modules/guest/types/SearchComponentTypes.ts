export type CategoryId = "buy" | "rent" | "commercial" | "projects";

export interface CategoryTab {
  readonly id: CategoryId;
  readonly label: string;
}

interface SearchFilters {
  category: CategoryId;
  categoryLabel: string;
  location: string;
  type: string;
  budget: string;
}

export type FilterType = {
  activeTab: CategoryId;
  locationQuery: string;
  propertyType: string;
  budget: string;
};

export type SearchPropType = {
  onSearchSubmit?: (filters: SearchFilters) => void;
  filters: FilterType;
  setFilters: React.Dispatch<React.SetStateAction<FilterType>>;
};
