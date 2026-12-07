
import { MapSearchSection } from "@/modules/guest/home/components/organisms/MapSearchSection"
import {SpecialDevelopersSec}  from "@/modules/guest/components/organisms/SpecialDevelopersSec"
import ReviewSection from "@/modules/guest/components/organisms/ReviewSection";
import TestimonialCard from "@/modules/guest/components/organisms/TestimonialCard";

export default function Home() {
  return (
    <main>
      <MapSearchSection />
  	  <SpecialDevelopersSec />	
      <ReviewSection />
      <TestimonialCard />
    </main>
  )
}
