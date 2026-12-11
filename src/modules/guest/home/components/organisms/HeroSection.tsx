"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { heroImage } from "@/assets/images/images";
import SearchComponent from "../molecules/SearchComponent";
import { FilterType, RealEstateHeroProps, SearchFilters } from "../../../types/types";

export default function HeroSection({
  onSearchSubmit,
  heroImageUrl = heroImage.src,
}: RealEstateHeroProps) {
  const t = useTranslations("guest.home.hero");

  const [filters, setFilters] = useState<FilterType>({
    activeTab: "buy",
    locationQuery: "",
    propertyType: "",
    budget: "",
  });

  const [, setSearchFeedback] = useState<SearchFilters | null>(null);

  const handleDismissFeedback = useCallback(() => {
    setSearchFeedback(null);
  }, []);

  void handleDismissFeedback;

  return (
    <div className="bg-background text-foreground ds-transition selection:bg-primary/30 min-h-screen font-sans">
      <section aria-label={t("sectionAriaLabel")} className="relative w-full pb-28 sm:pb-32">
        <div className="relative z-0 flex min-h-135 w-full flex-col items-center justify-start overflow-visible px-4 pt-7 sm:min-h-150 sm:px-6 sm:pt-10 lg:min-h-160 lg:px-8">
          <Image
            src={heroImageUrl}
            alt={t("imageAlt")}
            fill
            priority
            sizes="100vw"
            quality={85}
            className="-z-20 object-cover object-center select-none"
          />

          <div className="ds-bg-hero-overlay absolute inset-0 -z-10" aria-hidden="true" />

          <header className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
            <div className="ds-bg-hero-glass ds-border-hero-glass ds-shadow-card relative w-full max-w-220 rounded-2xl border px-6 pt-0 pb-7 backdrop-blur-lg sm:px-12 sm:pb-8">
              <div className="ds-bg-hero-badge ds-text-gold-darker ds-shadow-sm ds-border-muted mx-auto w-fit rounded-t-lg rounded-b-2xl border-x border-b px-8 py-2 backdrop-blur-sm sm:px-12">
                <span className="text-xs font-bold tracking-wide sm:text-sm">{t("badge")}</span>
              </div>

              <p className="ds-text-primary-brand ds-text-hero-subtitle mt-5 leading-relaxed font-bold sm:mt-6">
                {t("descriptionLine1")}
                <br className="hidden sm:inline" /> {t("descriptionLine2")}
              </p>
            </div>

            <h1 className="font-heading ds-text-panel ds-text-hero-title ds-drop-shadow-hero mt-4 leading-tight font-extrabold tracking-tight sm:mt-5">
              {t("titleLine1")}
              <br />
              {t("titleLine2")}
            </h1>
          </header>

          <SearchComponent
            onSearchSubmit={onSearchSubmit}
            filters={filters}
            setFilters={setFilters}
          />
        </div>
      </section>
    </div>
  );
}
