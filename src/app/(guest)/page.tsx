import { MapSearchSection } from "@/modules/guest/components/organisms/home/MapSearchSection";
import { SpecialDevelpoersSec } from "@/modules/guest/components/organisms/SpecialDevelpoersSec";
import ReviewSection from "@/modules/guest/components/organisms/ReviewSection";
import TestimonialCard from "@/modules/guest/components/organisms/TestimonialCard";

export default function Home() {
  return (
    <main>
      <MapSearchSection />
      <SpecialDevelpoersSec />
      <ReviewSection />
      <TestimonialCard />
    </main>
  );
}
