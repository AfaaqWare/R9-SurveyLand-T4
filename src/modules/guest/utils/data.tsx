import { CategoryTab } from "../types/SearchComponentTypes";
import { avp1 } from "@/assets/images/images";
import { avp2 } from "@/assets/images/images";
import { avp3 } from "@/assets/images/images";
import { Project } from "../types/types";

import { CategoryTab } from "../types/types";
import type { TermItem } from "@/modules/guest/types/types";

export const CATEGORY_TABS: readonly CategoryTab[] = [
  { id: "buy", label: "شراء" },
  { id: "rent", label: "إيجار" },
  { id: "commercial", label: "تجاري وإداري" },
  { id: "projects", label: "مشروعات جديدة" },
] as const;

export const PROPERTY_TYPES: string[] = [
  "شقة سكنية",
  "فيلا مستقلة",
  "توين هاوس / تاون هاوس",
  "دوبلكس / بنتهاوس",
  "مكتب إداري",
  "محل تجاري",
];

export const BUDGET_RANGES: string[] = [
  "أقل من ٢ مليون ج.م",
  "٢ - ٥ مليون ج.م",
  "٥ - ١٠ مليون ج.م",
  "١٠ - ٢٠ مليون ج.م",
  "أكثر من ٢٠ مليون ج.م",
];

export const availableProjects: Project[] = [
  {
    "id": 1,
    "title": "فيلا مودرن مستقلة",
    "price": 2150000,
    "currency": "ج.م",
    "location": "6 أكتوبر، الحزام الأخضر",
    "status": "قيد الإنشاء",
    "bedrooms": 4,
    "bathrooms": 4,
    "area": 380,
    "areaUnit": "م²",
    "image": avp2
  },
  {
    "id": 2,
    "title": "شقة دوبلكس - الواجهة البحرية",
    "price": 13900000,
    "currency": "ج.م",
    "location": "الإسكندرية، جليم",
    "status": "قيد الإنشاء",
    "bedrooms": 3,
    "bathrooms": 3,
    "area": 220,
    "areaUnit": "م²",
    "image": avp1
  },
 {
    "id": 3,
    "title": "فيلا مودرن في التجمع الخامس",
    "price": 28450000,
    "currency": "ج.م",
    "location": "القاهرة، حي النرجس",
    "status": "قيد الإنشاء",
    "bedrooms": 5,
    "bathrooms": 4,
    "area": 450,
    "areaUnit": "م²",
    "image": avp3
  }

];
// Terms and Conditions page data
export const TERMS_LIST: readonly TermItem[] = [
  { key: "acceptance", number: "01" },
  { key: "serviceNature", number: "02" },
  { key: "userAccount", number: "03" },
  { key: "intellectualProperty", number: "04" },
  { key: "acceptableUse", number: "05" },
  { key: "disclaimer", number: "06" },
  { key: "governingLaw", number: "07" },
  { key: "updates", number: "08" },
];
