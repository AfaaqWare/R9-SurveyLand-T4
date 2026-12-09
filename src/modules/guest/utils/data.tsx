import { CategoryTab } from "../types/SearchComponentTypes";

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

export const ContactData: string[] = [
  "اقتراح",
  "إعلان",
  "مشكلة تقنية",
  "استفسار عام",
  "شراكة",
  "شكوى",
];

// Contact Page
import { ContactInfoType } from "../types/types";
import { BiSolidPhoneCall } from "react-icons/bi";
import { PiMapPinAreaFill } from "react-icons/pi";
import { FaWhatsapp } from "react-icons/fa";
import { CiMail } from "react-icons/ci";

export const ContactInfo: ContactInfoType[] = [
  {
    id: "1",
    title: "اتصل بنا",
    subTitle: "19XXX",
    info: "السبت - الخميس : 9 ص: 6 م",
    icon: <BiSolidPhoneCall />,
  },
  {
    id: "2",
    title: "العنوان",
    subTitle: "القاهرة الجديدة، مصر",
    info: "التجمع الخامس، القاهرة",
    icon: <PiMapPinAreaFill />,
  },
  {
    id: "3",
    title: "واتساب",
    subTitle: "01xxxxxxxxx",
    info: "متاح 24/7",
    icon: <FaWhatsapp />,
  },
  {
    id: "4",
    title: "البريد الإلكتروني",
    subTitle: "info@aqarroad.com",
    info: "نرد خلال 24 ساعة",
    icon: <CiMail />,
  },
];
