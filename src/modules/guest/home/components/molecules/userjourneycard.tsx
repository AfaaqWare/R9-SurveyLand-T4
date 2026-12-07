import { UserJourneyType } from "@/modules/guest/types/about.types"
import { useTranslations } from "next-intl"
interface UserJourneyCardProps {
    item: UserJourneyType;
}
function UserJourneyCard ({item}:UserJourneyCardProps){
    const IconComponent = item.icon
    const t = useTranslations("userJourney")
    return(
        <div >
                <div className="bg-secondary p-[24px]  border-1 ds-border rounded-2xl flex flex-col ">
                <div className=" border-1 border-primary  p-3 w-fit">
                <IconComponent className="text-primary w-8 h-8 "/>
                </div>
                <h1 className="text-white text-[24px] font-bold mt-3">{t(`cards.item${item.id}.title`)} </h1>
                <p className="ds-text-white-alt  text-[16px] mt-3  ">{t(`cards.item${item.id}.description`)}</p>
            </div> 
        </div>    
    )
}
export default UserJourneyCard