import Image from "next/image";
import { TeamMemberCardProps } from "@/modules/guest/types/our-team.types";

export default function TeamMemberCard({ name, image, jop }: TeamMemberCardProps) {
    return (
        <article className="w-[246px] max-w-full shrink-0">
            <div className="w-full cursor-pointer text-center overflow-hidden rounded-[16px] bg-[var(--gold-light-hover)] shadow-sm shadow-[rgba(139,125,77,0.08)] transition-all duration-500 ease-in-out hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(139,125,77,0.15)]">

                <div className="relative h-[189px] w-full">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        sizes="246px"
                        className="object-cover object-center"
                    />
                </div>

                <div className="px-[16px] py-[20px] lg:py-[28px]">
                    <h2 className="text-[16px] font-bold text-[var(--gold-dark)] sm:text-[18px]">
                        {name}
                    </h2>

                    <p className="text-[16px] font-light text-[var(--blue-dark-hover)] sm:text-[18px] lg:text-[20px]">
                        {jop}
                    </p>
                </div>

            </div>
        </article>
    );
}