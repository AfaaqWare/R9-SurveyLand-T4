"use client";

import React, { useCallback, useMemo } from "react";
import { useTranslations } from "next-intl";
import { Banknote, Building2, MapPin, Search } from "lucide-react";
import SelectDroplist from "../../../components/atoms/SelectDroplist";
import { BUDGET_RANGES, CATEGORY_TABS, PROPERTY_TYPES } from "../../../utils/data";
import { SearchFilters, SearchPropType } from "../../../types/types";

export default function SearchComponent({ onSearchSubmit, filters, setFilters }: SearchPropType) {
  const t = useTranslations("guest.home.hero.search");

  const getTabLabel = useCallback(
    (id: string, fallback: string) => (t.has(`tabs.${id}`) ? t(`tabs.${id}`) : fallback),
    [t]
  );

  const activeTabLabel = useMemo(() => {
    const activeTab = CATEGORY_TABS.find(tab => tab.id === filters.activeTab) ?? CATEGORY_TABS[0];
    return getTabLabel(activeTab.id, activeTab.label);
  }, [filters.activeTab, getTabLabel]);

  const handleSearch = useCallback(
    (e: React.SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault();

      const submittedFilters: SearchFilters = {
        category: filters.activeTab,
        categoryLabel: activeTabLabel,
        location: filters.locationQuery.trim() || t("defaults.location"),
        type: filters.propertyType || t("defaults.propertyType"),
        budget: filters.budget || t("defaults.budget"),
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
      t,
    ]
  );

  return (
    <div className="relative z-20 mt-10 w-full max-w-285 px-0 sm:absolute sm:-bottom-20 sm:left-1/2 sm:mt-0 sm:-translate-x-1/2 sm:px-6">
      <div className="ds-shadow-card rounded-2xl border border-(--gold-light-active) bg-(--gold-light) px-5 pt-5 pb-6 sm:rounded-xl sm:px-8 sm:pt-6 sm:pb-7">
        {/* Top Category Navigation Tabs */}
        <div
          role="tablist"
          aria-label={t("tabsAriaLabel")}
          className="flex flex-wrap items-center gap-6 border-b border-(--gold-light-active) pb-4 sm:gap-11"
        >
          {CATEGORY_TABS.map(tab => {
            const isActive = filters.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() =>
                  setFilters(prev => ({
                    ...prev,
                    activeTab: tab.id,
                  }))
                }
                className={`ds-transition-fast relative cursor-pointer rounded-sm pb-1 text-sm font-bold focus-visible:ring-2 focus-visible:ring-(--focus-ring-color) focus-visible:outline-none sm:text-[15px] ${
                  isActive ? "ds-text-primary" : "ds-text-secondary hover:text-(--gold-dark)"
                }`}
              >
                {getTabLabel(tab.id, tab.label)}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="ds-bg-primary absolute right-0 -bottom-4.25 left-0 h-[2.5px] rounded-full"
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
          aria-label={t("formAriaLabel")}
          className="mt-5 grid grid-cols-1 items-center gap-3 sm:gap-3.5 md:grid-cols-12"
        >
          {/* 1. Location Input Field */}
          <div className="relative flex items-center md:col-span-5">
            <label htmlFor="hero-location-input" className="sr-only">
              {t("locationLabel")}
            </label>
            <MapPin
              className="ds-text-secondary pointer-events-none absolute inset-s-4 h-5 w-5"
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
              onChange={e =>
                setFilters(prev => ({
                  ...prev,
                  locationQuery: e.target.value,
                }))
              }
              placeholder={t("locationPlaceholder")}
              className="focus:bg-card ds-text-primary placeholder:ds-text-secondary ds-border-alt focus:ds-border-focus ds-transition-fast h-13 w-full rounded-xl border bg-(--gold-light)/80 ps-11 pe-4 text-sm font-medium hover:bg-(--gold-light-hover) focus:ring-2 focus:ring-(--gold-normal)/25 focus:outline-none"
            />
          </div>

          {/* 2. Property Type Select Dropdown */}
          <SelectDroplist
            icon={
              <Building2
                className="ds-text-secondary pointer-events-none absolute inset-s-4 h-5 w-5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            }
            type="property"
            text={t("propertyType")}
            options={PROPERTY_TYPES}
            currentValue={filters.propertyType}
            callback={e =>
              setFilters(prev => ({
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
                className="ds-text-secondary pointer-events-none absolute inset-s-3.5 h-5 w-5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            }
            text={t("budget")}
            options={BUDGET_RANGES}
            currentValue={filters.budget}
            callback={e =>
              setFilters(prev => ({
                ...prev,
                budget: e.target.value,
              }))
            }
          />

          {/* 4. Search CTA Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="bg-primary hover:bg-primary-hover text-primary-foreground ds-shadow-sm ds-transition-fast flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-bold focus-visible:ring-2 focus-visible:ring-(--blue-darker) focus-visible:outline-none active:scale-[0.99] active:bg-(--gold-normal-active) sm:text-[15px]"
            >
              <Search
                className="text-primary-foreground h-4 w-4"
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <span>{t("searchButton")}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
