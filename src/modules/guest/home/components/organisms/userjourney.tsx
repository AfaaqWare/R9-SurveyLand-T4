import { userJourneyData } from "../../data/userjourneycard"
import UserJourneyCard from "../molecules/userjourneycard"
import { useTranslations } from "next-intl"
function UserJourney (){
     const t = useTranslations("userJourney")
    return(
        
            <section>
            <div className="flex flex-col gap-4">
            <h1 className="ds-text-header  font-bold mr-10 text-[32px]">{t("title")}</h1>
            <p className="ds-text-description mr-10 text-[22px]"> {t("subtitle")}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 m-6">
            {userJourneyData.map((item)=>
            <UserJourneyCard key={item.id} item={item} />
            )}
            </div>
        </section>
    )
}
export default UserJourney