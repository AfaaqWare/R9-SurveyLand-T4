import { MapSearchSection } from "@/modules/guest/home/components/organisms/MapSearchSection";
import { SpecialDevelopersSec } from "@/modules/guest/components/organisms/SpecialDevelopersSec";
import ReviewSection from "@/modules/guest/components/organisms/ReviewSection";
import TestimonialCard from "@/modules/guest/components/organisms/TestimonialCard";
import HeroSection from "@/modules/guest/home/components/organisms/HeroSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <MapSearchSection />
      <SpecialDevelopersSec />
      <SpecialDevelopersSec />
      <ReviewSection />
      <TestimonialCard />
    </main>
  );
}
