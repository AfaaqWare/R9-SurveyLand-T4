import { userJourneyData } from "../../data/userjourneycard"
import UserJourneyCard from "../molecules/userjourneycard"
function UserJourney (){
    return(
        
            <section>
            <div className="flex flex-col gap-4">
            <h1 className="ds-text-header  font-bold mr-10 text-[32px]">مسار المستخدم</h1>
            <p className="ds-text-description mr-10 text-[22px]">حلول ذكية لكل احتياجاتك العقارية تحت سقف واحد</p>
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