import { Search, Calendar, FileText } from "lucide-react"
function UserJourney (){
    return(
        <section>
            <div className="flex flex-col gap-4">
            <h1 className="text-[#27282A] font-bold mr-10 text-[32px]">مسار المستخدم</h1>
            <p className="ds-text-description mr-10 text-[22px]">حلول ذكية لكل احتياجاتك العقارية تحت سقف واحد</p>
            </div>
            <div className="grid md:grid-cols-3 grid-cols-1 gap-10 mt-6 m-10">

            <div className="bg-secondary p-[24px]  border-1 border-[#C4C6CF] rounded-2xl flex flex-col ">
                <div className=" border-1 border-primary  p-3 w-fit">
                <Search className="text-primary w-8 h-8 "/>
                </div>
                <h1 className="text-white text-[24px] font-bold mt-3">اختيار العقار المناسب  </h1>
                <p className="text-[#E0E2E7] text-[16px] mt-3  ">تصفح وتصفية أفضل الخيارات المتاحة لتعثر على العقار <br/>الذي يلبي احتياجاتك بدقة. </p>
            </div> 

            <div className="bg-secondary p-[24px] border-1 border-[#C4C6CF] rounded-2xl flex flex-col ">
                <div className=" border-1 border-primary  p-3 w-fit">
                <Calendar className="text-primary w-8 h-8 "/>
                </div>
                <h1 className="text-white text-[24px] font-bold mt-3"> المعاينة والتواصل  مباشرة</h1>
                <p className="text-[#E0E2E7] text-[16px] mt-3">جدولة المواعيد لمعاينة العقار على الطبيعة والتواصل <br/>المباشر مع المالك لإتمام الاتفاق. </p>
            </div>

            <div className="bg-secondary  p-[24px]  border-1 border-[#C4C6CF] rounded-2xl flex flex-col ">
                <div className=" border-1 border-primary p-3 w-fit">
                <FileText className="text-primary "/>
                </div>
                <h1 className="text-white text-[24px] font-bold mt-3"> مراجعة الأوراق وتوقيع العقود </h1>
                <p className="text-[#E0E2E7] text-[16px] mt-3"> فحص قانوني شامل للمستندات والوثائق الرسمية <br/>لضمان سلامة وإتمام عملية الشراء.</p>
            </div>   

            </div>
        </section>
    )
}
export default UserJourney