import { Search, Calendar, FileText } from "lucide-react"
import { UserJourneyType } from "../../types/about.types"
export const userJourneyData : UserJourneyType[] = [
    {
        id: 1,
        title:"اختيار العقار المناسب" ,
        description: "تصفح وتصفية أفضل الخيارات المتاحة لتعثر على العقار الذي يلبي احتياجاتك بدقة",
        icon: Search,
    },

    {
        id: 2,
        title:"المعاينة والتواصل مباشرة" ,
        description:" جدولة المواعيد لمعاينة العقار على الطبيعة والتواصل المباشر مع المالك لإتمام الاتفاق.",
        icon:Calendar,
    },

    {
        id: 3,
        title:"مراجعة الأوراق وتوقيع العقود" ,
        description:" فحص قانوني شامل للمستندات والوثائق الرسمية لضمان  سلامة وإتمام عملية الشراء.",
        icon:FileText,
    }
]