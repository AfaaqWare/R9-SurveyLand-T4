import { NavigationIcon, TrendingUpIcon } from "@/assets/icons/icons"

export const FEATURES = [
  { key: "location", icon: NavigationIcon },
  { key: "prices", icon: TrendingUpIcon },
] as const;

export const ABOUT_HERO_STATS = [
  { key: "activeUsers", value: "+100,000" },
  { key: "listedProperties", value: "+50,000" },
  { key: "realEstateAgents", value: "+500" },
  { key: "yearsExperience", value: "5" },
] as const;
