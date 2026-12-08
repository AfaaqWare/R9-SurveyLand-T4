
import { useTranslations } from "next-intl";

import TeamMemberCard from "../molecules/team-member-card";
import { teamMembers } from "@/modules/guest/utils/our-team.utils";

export default function OurTeam() {
    const t = useTranslations("guest.about.our-team");
    const cta = useTranslations("guest.about.cta");

    return (
        <section className="w-full py-[48px] sm:py-[64px] lg:py-[96px]">

            {/* Section Heading */}
            <div className="mb-[32px] px-[16px] text-center sm:mb-[40px]">
                <h2 className="mb-[12px] text-[24px] font-bold sm:mb-[16px] sm:text-[30px] lg:text-[36px] font-heading ds-text-primary">
                    {t("title")}
                </h2>

                <p className="text-[16px] font-normal sm:text-[18px] lg:text-[20px] font-sans ds-text-primary">
                    {t("description")}
                </p>
            </div>

            {/* Team Members */}
            <div className="mx-auto flex w-full max-w-[1400px] flex-wrap justify-center gap-[24px] px-[16px]">
                {teamMembers.map((member) => (
                    <TeamMemberCard
                        key={member.id}
                        name={t(`members.${member.key}.name`)}
                        jop={t(`members.${member.key}.role`)}
                        image={member.image}
                    />
                ))}
            </div>

            {/* Call To Action */}
            <div className="w-full px-[16px]">
                <div className="
                    mx-auto mt-[48px]
                    w-full max-w-[640px]
                    rounded-xl border ds-border-gold-dark-hover
                    px-[16px] py-[24px]
                    text-center ds-shadow-lg
                    sm:mt-[64px] sm:px-[32px] sm:py-[32px]
                    lg:mt-[88px]
                ">

                    <h2 className="text-[18px] font-bold ds-text-dash sm:text-[20px] lg:text-[24px] font-heading">
                        {cta("title")}
                    </h2>

                    <p className="mt-[8px] text-[13px] font-bold ds-text-blue-dark-hover sm:text-[14px] font-sans">
                        {cta("description")}
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-[24px] flex flex-col items-stretch justify-center gap-[12px] sm:mt-[32px] sm:flex-row sm:items-center sm:gap-[24px]">

                        <button
                            type="button"
                            className="cursor-pointer rounded-sm ds-bg-card px-[24px] py-[8px] text-[14px] ds-text-dash font-sans sm:text-[12px]"
                        >
                            {cta("contact")}
                        </button>

                        <button
                            type="button"
                            className="cursor-pointer rounded-sm ds-bg-dash px-[24px] py-[8px] text-[14px] ds-text-panel font-sans sm:text-[12px]"
                        >
                            {cta("add-property")}
                        </button>

                    </div>
                </div>
            </div>

        </section>
    );
}
