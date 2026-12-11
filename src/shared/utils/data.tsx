import { NavigationIcon, TrendingUpIcon } from "@/assets/icons/icons";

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

const projectOption1 = [
  { label: "كل المدن", value: null },
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
];
const projectOption2 = [
  { label: "الكل", value: null },
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
];
const projectOption3 = [
  { label: "كل المطورين", value: null },
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
];
const projectOption4 = [
  { label: "أي سعر", value: null },
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
];

export { projectOption1, projectOption2, projectOption3, projectOption4 };