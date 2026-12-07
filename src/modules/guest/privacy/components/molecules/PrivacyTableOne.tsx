import { PrivacyTablesTypes } from "@/modules/guest/types/privacyPage"
import { useTranslations } from "next-intl"

    interface PrivacyTablesProps {
            item: PrivacyTablesTypes
        }

function PrivacyTableOne ({item}:PrivacyTablesProps) {
     const t = useTranslations("privacyPage")
    return(
        <div className="border-2 border-primary m-8 bg-table rounded-lg">
            <div className="flex items-center mr-4">
            <span> {item.icon} </span>
            <h2 className="p-4 text-[20px] text-black">{t(`cards.item${item.id}`)}</h2>
            </div>
        </div>
    )
}
export default PrivacyTableOne