
import ReviewSection from "@/modules/guest/components/organisms/ReviewSection";
import TestimonialCard from "@/modules/guest/components/organisms/TestimonialCard";
import { MapSearchSection } from "@/modules/guest/home/components/organisms/MapSearchSection"

export default function Home() {
  return (
    <main>
      <MapSearchSection />
      <ReviewSection />
      <TestimonialCard />
    </main>
  )
}
