import Image, { type StaticImageData } from "next/image";

type TeamMemberCardProps = {
    name: string;
    image: StaticImageData;
    jop: string;
};

export default function TeamMemberCard({ name, image, jop }: TeamMemberCardProps) {
    return (
        <article className="w-[246px] max-w-full shrink-0">
            <div className="w-full text-center overflow-hidden rounded-[16px] bg-[#F5F2E8] shadow-lg shadow-black">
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
                    <h2 className="text-[16px] font-bold text-[#6F643D] sm:text-[18px] ">
                        {name}
                    </h2>
                    <p className="text-[16px] font-light text-[#1C2638] sm:text-[18px] lg:text-[20px] ">
                        {jop}
                    </p>
                </div>
            </div>
        </article>
    );
}