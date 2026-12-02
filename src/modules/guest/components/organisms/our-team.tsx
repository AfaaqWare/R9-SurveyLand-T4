import TeamMemberCard from "../molecules/team-member-card";

import noorImage from "@/assets/images/our-team/member1.png";
import mostafaImage from "@/assets/images/our-team/member2.png";
import saraImage from "@/assets/images/our-team/member3.png";
import kareemImage from "@/assets/images/our-team/member4.png";
import ahmedImage from "@/assets/images/our-team/member5.png";
import {Button} from "@/shared/components/ui/button";

const teamMembers = [
    { id: 5, name: "أحمد الشرقاوي", role: "المدير التنفيذي", image: ahmedImage },
    { id: 1, name: "نور الهدى", role: "مديرة التسويق", image: noorImage },
    { id: 3, name: "كريم نبيل", role: "مدير التقنية", image: kareemImage },
    { id: 2, name: "مصطفى محمد", role: "مدير الإنتاج", image: mostafaImage },
    { id: 4, name: "سارة منصور", role: "مديرة المنتج", image: saraImage },
];

export default function OurTeam() {
    return (
        <section className="w-full  py-[48px] sm:py-[64px] lg:py-[96px]">
            <div className="mb-[32px] px-[16px] text-center sm:mb-[40px]">
                <h2 className="mb-[12px] text-[24px] font-bold sm:mb-[16px] sm:text-[30px] lg:text-[36px] font-[family-name:var(--font-cairo)]">
                    فريقنا
                </h2>
                <p className="text-[16px] font-normal sm:text-[18px] lg:text-[20px] font-[family-name:var(--font-cairo)]">
                    العقول التي تُديرها شغف العقارات والتقنية
                </p>
            </div>

            <div className="mx-auto flex w-full max-w-[1400px] flex-wrap justify-center gap-[24px] px-[16px]">
                {teamMembers.map((member) => (
                    <TeamMemberCard
                        key={member.id}
                        name={member.name}
                        jop={member.role}
                        image={member.image}
                    />
                ))}
            </div>

            <div className="w-full px-[16px]">
                <div className="mx-auto mt-[48px] w-full max-w-[640px] rounded-xl border border-[#6F643D] px-[16px] py-[24px] text-center shadow-lg shadow-[#6F643D] sm:mt-[64px] sm:px-[32px] sm:py-[32px] lg:mt-[88px]">
                    <h2 className="text-[18px] font-bold text-black sm:text-[20px] lg:text-[24px] font-[family-name:var(--font-cairo)]">
                        هل أنت مستعد تبدأ رحلتك العقارية؟
                    </h2>

                    <p className="mt-[8px] text-[13px] font-bold text-[#1C2638] sm:text-[14px] font-[family-name:var(--font-cairo)]">
                        انضم لآلاف الباحثين والمعلنين على عقار رود اليوم
                    </p>

                    <div className="mt-[24px] flex flex-col items-stretch justify-center gap-[12px] sm:mt-[32px] sm:flex-row sm:items-center sm:gap-[24px]">
                        <button
                            type="button"
                            className="cursor-pointer rounded-sm bg-white px-[24px] py-[8px] text-[14px] text-black font-[family-name:var(--font-cairo)] sm:text-[12px]"
                        >
                            تواصل معنا
                        </button>

                        <button
                            type="button"
                            className="cursor-pointer rounded-sm bg-black px-[24px] py-[8px] text-[14px] text-white font-[family-name:var(--font-cairo)] sm:text-[12px]"
                        >
                            أضف عقارك مجاناً
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}