import { MapSearchSection } from "@/modules/guest/home/components/organisms/MapSearchSection";
import { SpecialDevelpoersSec } from "@/modules/guest/components/organisms/SpecialDevelpoersSec";
import ReviewSection from "@/modules/guest/components/organisms/ReviewSection";
import TestimonialCard from "@/modules/guest/components/organisms/TestimonialCard";
import HeroSection from "@/modules/guest/home/components/organisms/HeroSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <MapSearchSection />
      <SpecialDevelpoersSec />
      <ReviewSection />
      <TestimonialCard />
    </main>
  );
}
