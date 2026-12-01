import Image from "next/image";
import { heroAbout } from "@/assets/images/images";
import AboutStatCard from "@/modules/guest/components/molecules/about/AboutStatCard";

const ABOUT_HERO_STATS = [
  { id: "active-users", value: "+100,000", label: "مستخدم نشط" },
  { id: "listed-properties", value: "+50,000", label: "عقار مدرج" },
  { id: "real-estate-agents", value: "+500", label: "وكيل عقاري" },
  { id: "years-experience", value: "5", label: "سنوات خبرة" },
] as const;

//About Us hero banner and statistics strip.
export default function AboutHeroSection() {
  return (
    <section aria-labelledby="about-hero-heading" className="w-full pb-14 md:pb-16">
      {/* Hero banner */}
      <div className="relative min-h-[340px] w-full overflow-hidden md:h-[368px]">
        <Image
          src={heroAbout}
          alt=""
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-[center_60%]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/55"
        />

        <div className="relative z-10 mx-auto flex min-h-[340px] w-full max-w-[1280px] items-center justify-center px-6 pt-10 pb-16 md:h-full md:justify-start md:px-12 md:pt-8 lg:px-16">
          <div className="flex w-full max-w-[533px] flex-col items-center gap-[22px] text-center text-[var(--blue-light-hover)]">
            <h1
              id="about-hero-heading"
              className="text-[28px] leading-[42px] font-bold tracking-normal sm:text-[34px] sm:leading-[50px] md:text-[40px] md:leading-[60px]"
            >
              نُعيد تشكيل تجربة
              <br />
              البحث العقاري في مصر
            </h1>

            <p className="text-[16px] leading-[26px] font-bold tracking-normal sm:text-[18px] sm:leading-[28px] md:text-[22px] md:leading-[30px]">
              هدفنا : أن يجد كل مصري منزل أحلامه بسهولة وأمان.{" "}
              <br className="hidden md:inline" />
              اليوم نفخر بخدمة أكثر من 120 ألف مستخدم شهرياً.
            </p>
          </div>
        </div>
      </div>

      {/* statistics cards */}
      <div className="relative z-20 mx-auto -mt-10 w-full max-w-[914px] px-4 md:-mt-[49px] lg:max-w-[882px] lg:px-0">
        <ul className="grid grid-cols-2 gap-4 sm:gap-[22px] lg:grid-cols-4">
          {ABOUT_HERO_STATS.map((stat) => (
            <li key={stat.id}>
              <AboutStatCard value={stat.value} label={stat.label} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
