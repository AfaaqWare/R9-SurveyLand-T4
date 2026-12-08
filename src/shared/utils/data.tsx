import { NavigationIcon, TrendingUpIcon } from "@/assets/icons/icons";
import { UserProfileSummary } from "../types/types";

export const FEATURES = [
  { key: "location", icon: NavigationIcon },
  { key: "prices", icon: TrendingUpIcon },
] as const;

export const ABOUT_HERO_STATS = [
  { id: "active-users", value: "+100,000", label: "مستخدم نشط" },
  { id: "listed-properties", value: "+50,000", label: "عقار مدرج" },
  { id: "real-estate-agents", value: "+500", label: "وكيل عقاري" },
  { id: "years-experience", value: "5", label: "سنوات خبرة" },
] as const;

export const CURRENT_USER_PROFILE: UserProfileSummary = {
  name: "محمد عبدالله العمري",
  initial: "م",
  verifiedLabel: "حساب موثق",
  avatarUrl: "/images/mock/user-avatar.jpg",
};

export const INITIAL_UNREAD_COUNTS = {
  messages: 4,
  notifications: 3,
} as const;
