import { useTranslations } from "next-intl"
import { PrivacyTablesData } from "../../data/privacyData"
import PrivacyTableOne from "../molecules/PrivacyTableOne"
function PrivacyTablesSection() {
    const t = useTranslations("privacyPage")
    return(
        <section >
            <div className="mt-10 mr-10">
                <h1 className="font-bold text-4xl text-black">{t("contents.sectionTitle")}</h1>
            </div>
        <div className="grid md:grid-cols-4 grid-cols-1 gap-1 mt-10 ds-bg-blue-light m-4">
            {PrivacyTablesData.map((item)=>
            (<PrivacyTableOne key={item.id} item={item}/>)
            )}
        </div>
        </section>
    )
}
export default PrivacyTablesSection