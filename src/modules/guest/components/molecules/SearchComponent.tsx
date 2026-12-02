// import { Banknote, Building2, ChevronDown, MapPin, Search } from "lucide-react";
// import { useCallback, useMemo, useState } from "react";
// import SelectDroplist from "../atoms/SelectDroplist";

// type CategoryId = "buy" | "rent" | "commercial" | "projects";

// interface CategoryTab {
//   readonly id: CategoryId;
//   readonly label: string;
// }

// interface SearchFilters {
//   category: CategoryId;
//   categoryLabel: string;
//   location: string;
//   type: string;
//   budget: string;
// }

// interface RealEstateHeroProps {
//   /** Optional callback for parent integration or Next.js router navigation */
//   onSearchSubmit?: (filters: SearchFilters) => void;
//   /** Optional override for the hero background image */
//   heroImageUrl?: string;
// }
// const CATEGORY_TABS: CategoryTab[] = [
//   { id: "buy", label: "شراء" },
//   { id: "rent", label: "إيجار" },
//   { id: "commercial", label: "تجاري وإداري" },
//   { id: "projects", label: "مشروعات جديدة" },
// ] as const;

// const PROPERTY_TYPES: string[] = [
//   "شقة سكنية",
//   "فيلا مستقلة",
//   "توين هاوس / تاون هاوس",
//   "دوبلكس / بنتهاوس",
//   "مكتب إداري",
//   "محل تجاري",
// ] as const;

// const BUDGET_RANGES: string[] = [
//   "أقل من ٢ مليون ج.م",
//   "٢ - ٥ مليون ج.م",
//   "٥ - ١٠ مليون ج.م",
//   "١٠ - ٢٠ مليون ج.م",
//   "أكثر من ٢٠ مليون ج.م",
// ] as const;
// type filterType = {
//   activeTab: CategoryId;
//   locationQuery: string;
//   propertyType: string;
//   budget: string;
// };
// type searchPropType = {
//   onSearchSubmit?: (filters: SearchFilters) => void;
//   filters: filterType;
//   setFilters: React.Dispatch<React.SetStateAction<filterType>>;
// };
// export default function SearchComponent({
//   onSearchSubmit,
//   filters,
//   setFilters,
// }: searchPropType) {
//   //   const [activeTab, setActiveTab] = useState<CategoryId>("buy");
//   //   const [locationQuery, setLocationQuery] = useState<string>("");
//   //   const [propertyType, setPropertyType] = useState<string>("");
//   //   const [budget, setBudget] = useState<string>("");
//   //   const [searchFeedback, setSearchFeedback] = useState<SearchFilters | null>(
//   //     null,
//   //   );

//   const activeTabLabel = useMemo(
//     () =>
//       CATEGORY_TABS.find((tab) => tab.id === filters.activeTab)?.label ??
//       CATEGORY_TABS[0].label,
//     [filters.activeTab],
//   );

//   const handleSearch = useCallback(
//     (e: React.SyntheticEvent<HTMLFormElement>) => {
//       e.preventDefault();

//       const filters1: SearchFilters = {
//         category: filters.activeTab,
//         categoryLabel: activeTabLabel,
//         location: filters.locationQuery.trim() || "جميع المناطق في مصر",
//         type: filters.propertyType || "جميع أنواع العقارات",
//         budget: filters.budget || "مفتوحة",
//       };

//       //   setSearchFeedback(filters);
//       onSearchSubmit?.(filters1);
//     },
//     [
//       filters.activeTab,
//       activeTabLabel,
//       filters.locationQuery,
//       filters.propertyType,
//       filters.budget,
//       onSearchSubmit,
//     ],
//   );

//   //   const handleDismissFeedback = useCallback(() => {
//   //     setSearchFeedback(null);
//   //   }, []);
//   return (
//     <div className="relative sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:-bottom-20 z-20 w-full max-w-[1140px] mt-10 sm:mt-0 px-0 sm:px-6">
//       <div className="bg-[#F9F6EE] rounded-2xl sm:rounded-[20px] shadow-[0_18px_45px_rgba(18,22,30,0.14)] border border-[#EAE3D2] px-5 sm:px-8 pt-5 pb-6 sm:pt-6 sm:pb-7">
//         {/* Top Category Navigation Tabs */}
//         <div
//           role="tablist"
//           aria-label="فئة البحث العقاري"
//           className="flex flex-wrap items-center gap-6 sm:gap-11 pb-4 border-b border-[#E5DEC9]"
//         >
//           {CATEGORY_TABS.map((tab) => {
//             const isActive = filters.activeTab === tab.id;
//             return (
//               <button
//                 key={tab.id}
//                 type="button"
//                 role="tab"
//                 aria-selected={isActive}
//                 onClick={() =>
//                   setFilters((prev) => ({
//                     ...prev,
//                     activeTab: tab.id,
//                   }))
//                 }
//                 className={`relative pb-1 text-sm sm:text-[15px] font-bold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89F5D] rounded-sm ${
//                   isActive
//                     ? "text-[#22201C]"
//                     : "text-[#4A463F] hover:text-[#9E8447]"
//                 }`}
//               >
//                 {tab.label}
//                 {isActive && (
//                   <span
//                     aria-hidden="true"
//                     className="absolute -bottom-[17px] right-0 left-0 h-[2.5px] bg-[#B89F5D] rounded-full"
//                   />
//                 )}
//               </button>
//             );
//           })}
//         </div>

//         {/* Search Controls Row */}
//         <form
//           onSubmit={handleSearch}
//           role="search"
//           aria-label="نموذج البحث عن عقار"
//           className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-3.5 items-center"
//         >
//           {/* 1. Location Input Field */}
//           <div className="md:col-span-5 relative flex items-center">
//             <label htmlFor="hero-location-input" className="sr-only">
//               المدينة، الحي أو المعلم المفضل
//             </label>
//             <MapPin
//               className="w-5 h-5 text-[#6D675B] absolute end-4 pointer-events-none"
//               strokeWidth={1.8}
//               aria-hidden="true"
//             />
//             <input
//               id="hero-location-input"
//               name="location"
//               type="text"
//               autoComplete="off"
//               suppressHydrationWarning
//               value={filters.locationQuery}
//               onChange={(e) =>
//                 setFilters((prev) => ({
//                   ...prev,
//                   locationQuery: e.target.value,
//                 }))
//               }
//               placeholder="المدينة، الحي أو المعلم المفضل..."
//               className="w-full h-[52px] pe-11 ps-4 bg-[#F5F1E6]/70 hover:bg-[#F3EFE2] focus:bg-white text-[#2B2925] placeholder-[#7C766A] text-sm font-medium rounded-xl border border-[#D8D0BE] focus:border-[#B89F5D] focus:outline-none focus:ring-2 focus:ring-[#B89F5D]/20 transition-all"
//             />
//           </div>

//           {/* 2. Property Type Select Dropdown */}
//           <SelectDroplist
//             icon={
//               <Building2
//                 className="w-5 h-5 text-[#6D675B] absolute end-4 pointer-events-none"
//                 strokeWidth={1.8}
//                 aria-hidden="true"
//               />
//             }
//             type="property"
//             text="نوع العقار"
//             options={PROPERTY_TYPES}
//             currentValue={filters.propertyType}
//             callback={(e) =>
//               setFilters((prev) => ({
//                 ...prev,
//                 propertyType: e.target.value,
//               }))
//             }
//           />
//           {/* <div className="md:col-span-3 relative flex items-center">
//             <label htmlFor="hero-property-type" className="sr-only">
//               نوع العقار
//             </label>
//             <Building2
//               className="w-5 h-5 text-[#6D675B] absolute end-4 pointer-events-none"
//               strokeWidth={1.8}
//               aria-hidden="true"
//             />
//             <select
//               id="hero-property-type"
//               name="propertyType"
//               suppressHydrationWarning
//               value={filters.propertyType}
//               onChange={(e) =>
//                 setFilters((prev) => ({
//                   ...prev,
//                   propertyType: e.target.value,
//                 }))
//               }
//               className="w-full h-[52px] pe-11 ps-9 appearance-none bg-[#F5F1E6]/70 hover:bg-[#F3EFE2] focus:bg-white text-[#575248] text-sm font-medium rounded-xl border border-[#D8D0BE] focus:border-[#B89F5D] focus:outline-none focus:ring-2 focus:ring-[#B89F5D]/20 transition-all cursor-pointer"
//             >
//               <option value="">نوع العقار</option>
//               {PROPERTY_TYPES.map((type) => (
//                 <option key={type} value={type}>
//                   {type}
//                 </option>
//               ))}
//             </select>
//             <ChevronDown
//               className="w-4 h-4 text-[#6D675B] absolute start-3.5 pointer-events-none"
//               strokeWidth={2}
//               aria-hidden="true"
//             />
//           </div> */}

//           {/* 3. Budget Select Dropdown */}
//           <SelectDroplist
//             type="budget"
//             icon={
//               <Banknote
//                 className="w-5 h-5 text-[#6D675B] absolute end-3.5 pointer-events-none"
//                 strokeWidth={1.8}
//                 aria-hidden="true"
//               />
//             }
//             text="الميزانية"
//             options={BUDGET_RANGES}
//             currentValue={filters.budget}
//             callback={(e) =>
//               setFilters((prev) => ({
//                 ...prev,
//                 budget: e.target.value,
//               }))
//             }
//           />
//           {/* <div className="md:col-span-2 relative flex items-center">
//             <label htmlFor="hero-budget" className="sr-only">
//               الميزانية
//             </label>
//             <Banknote
//               className="w-5 h-5 text-[#6D675B] absolute end-3.5 pointer-events-none"
//               strokeWidth={1.8}
//               aria-hidden="true"
//             />
//             <select
//               id="hero-budget"
//               name="budget"
//               suppressHydrationWarning
//               value={filters.budget}
//               onChange={(e) =>
//                 setFilters((prev) => ({
//                   ...prev,
//                   budget: e.target.value,
//                 }))
//               }
//               className="w-full h-[52px] pe-10 ps-8 appearance-none bg-[#F5F1E6]/70 hover:bg-[#F3EFE2] focus:bg-white text-[#575248] text-sm font-medium rounded-xl border border-[#D8D0BE] focus:border-[#B89F5D] focus:outline-none focus:ring-2 focus:ring-[#B89F5D]/20 transition-all cursor-pointer"
//             >
//               <option value="">الميزانية</option>
//               {BUDGET_RANGES.map((range) => (
//                 <option key={range} value={range}>
//                   {range}
//                 </option>
//               ))}
//             </select>
//             <ChevronDown
//               className="w-4 h-4 text-[#6D675B] absolute start-3.5 pointer-events-none"
//               strokeWidth={2}
//               aria-hidden="true"
//             />
//           </div> */}

//           {/* 4. Search CTA Button */}
//           <div className="md:col-span-2">
//             <button
//               type="submit"
//               className="w-full h-[52px] bg-[#B89F5D] hover:bg-[#A68D4D] active:scale-[0.99] text-[#232018] font-bold text-sm sm:text-[15px] rounded-xl shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#232018]"
//             >
//               <Search
//                 className="w-4 h-4 text-[#232018]"
//                 strokeWidth={2.2}
//                 aria-hidden="true"
//               />
//               <span>بحث</span>
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }
"use client";

import React, { useCallback, useMemo } from "react";
import { Banknote, Building2, MapPin, Search } from "lucide-react";
import SelectDroplist from "../atoms/SelectDroplist";

type CategoryId = "buy" | "rent" | "commercial" | "projects";

interface CategoryTab {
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

const CATEGORY_TABS: readonly CategoryTab[] = [
  { id: "buy", label: "شراء" },
  { id: "rent", label: "إيجار" },
  { id: "commercial", label: "تجاري وإداري" },
  { id: "projects", label: "مشروعات جديدة" },
] as const;

const PROPERTY_TYPES: string[] = [
  "شقة سكنية",
  "فيلا مستقلة",
  "توين هاوس / تاون هاوس",
  "دوبلكس / بنتهاوس",
  "مكتب إداري",
  "محل تجاري",
];

const BUDGET_RANGES: string[] = [
  "أقل من ٢ مليون ج.م",
  "٢ - ٥ مليون ج.م",
  "٥ - ١٠ مليون ج.م",
  "١٠ - ٢٠ مليون ج.م",
  "أكثر من ٢٠ مليون ج.م",
];

type FilterType = {
  activeTab: CategoryId;
  locationQuery: string;
  propertyType: string;
  budget: string;
};

type SearchPropType = {
  onSearchSubmit?: (filters: SearchFilters) => void;
  filters: FilterType;
  setFilters: React.Dispatch<React.SetStateAction<FilterType>>;
};

export default function SearchComponent({
  onSearchSubmit,
  filters,
  setFilters,
}: SearchPropType) {
  const activeTabLabel = useMemo(
    () =>
      CATEGORY_TABS.find((tab) => tab.id === filters.activeTab)?.label ??
      CATEGORY_TABS[0].label,
    [filters.activeTab],
  );

  const handleSearch = useCallback(
    (e: React.SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault();

      const submittedFilters: SearchFilters = {
        category: filters.activeTab,
        categoryLabel: activeTabLabel,
        location: filters.locationQuery.trim() || "جميع المناطق في مصر",
        type: filters.propertyType || "جميع أنواع العقارات",
        budget: filters.budget || "مفتوحة",
      };

      onSearchSubmit?.(submittedFilters);
    },
    [
      filters.activeTab,
      activeTabLabel,
      filters.locationQuery,
      filters.propertyType,
      filters.budget,
      onSearchSubmit,
    ],
  );

  return (
    <div className="relative sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:-bottom-20 z-20 w-full max-w-285 mt-10 sm:mt-0 px-0 sm:px-6">
      <div className="bg-(--gold-light) rounded-2xl sm:rounded-xl ds-shadow-card border border-(--gold-light-active) px-5 sm:px-8 pt-5 pb-6 sm:pt-6 sm:pb-7">
        {/* Top Category Navigation Tabs */}
        <div
          role="tablist"
          aria-label="فئة البحث العقاري"
          className="flex flex-wrap items-center gap-6 sm:gap-11 pb-4 border-b border-(--gold-light-active)"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = filters.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    activeTab: tab.id,
                  }))
                }
                className={`relative pb-1 text-sm sm:text-[15px] font-bold ds-transition-fast cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--focus-ring-color) rounded-sm ${
                  isActive
                    ? "ds-text-primary"
                    : "ds-text-secondary hover:text-(--gold-dark)"
                }`}
              >
                {tab.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-4.25 right-0 left-0 h-[2.5px] ds-bg-primary rounded-full"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Search Controls Row */}
        <form
          onSubmit={handleSearch}
          role="search"
          aria-label="نموذج البحث عن عقار"
          className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-3.5 items-center"
        >
          {/* 1. Location Input Field */}
          <div className="md:col-span-5 relative flex items-center">
            <label htmlFor="hero-location-input" className="sr-only">
              المدينة، الحي أو المعلم المفضل
            </label>
            <MapPin
              className="w-5 h-5 ds-text-secondary absolute inset-e-4 pointer-events-none"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <input
              id="hero-location-input"
              name="location"
              type="text"
              autoComplete="off"
              suppressHydrationWarning
              value={filters.locationQuery}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  locationQuery: e.target.value,
                }))
              }
              placeholder="المدينة، الحي أو المعلم المفضل..."
              className="w-full h-13 pe-11 ps-4 bg-(--gold-light)/80 hover:bg-(--gold-light-hover) focus:bg-card ds-text-primary placeholder:ds-text-secondary text-sm font-medium rounded-xl border ds-border-alt focus:ds-border-focus focus:outline-none focus:ring-2 focus:ring-(--gold-normal)/25 ds-transition-fast"
            />
          </div>

          {/* 2. Property Type Select Dropdown */}
          <SelectDroplist
            icon={
              <Building2
                className="w-5 h-5 ds-text-secondary absolute inset-e-4 pointer-events-none"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            }
            type="property"
            text="نوع العقار"
            options={PROPERTY_TYPES}
            currentValue={filters.propertyType}
            callback={(e) =>
              setFilters((prev) => ({
                ...prev,
                propertyType: e.target.value,
              }))
            }
          />

          {/* 3. Budget Select Dropdown */}
          <SelectDroplist
            type="budget"
            icon={
              <Banknote
                className="w-5 h-5 ds-text-secondary absolute inset-e-3.5 pointer-events-none"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            }
            text="الميزانية"
            options={BUDGET_RANGES}
            currentValue={filters.budget}
            callback={(e) =>
              setFilters((prev) => ({
                ...prev,
                budget: e.target.value,
              }))
            }
          />

          {/* 4. Search CTA Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full h-13 bg-primary hover:bg-primary-hover active:bg-(--gold-normal-active) active:scale-[0.99] text-primary-foreground font-bold text-sm sm:text-[15px] rounded-xl ds-shadow-sm ds-transition-fast flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--blue-darker)"
            >
              <Search
                className="w-4 h-4 text-primary-foreground"
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <span>بحث</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
