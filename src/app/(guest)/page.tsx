
// import { MapSearchSection } from "@/modules/guest/components/organisms/home/MapSearchSection"
import {SpecialDevelpoersSec}  from "@/modules/guest/components/organisms/SpecialDevelpoersSec"
import ReviewSection from "@/modules/guest/components/organisms/ReviewSection";
import TestimonialCard from "@/modules/guest/components/organisms/TestimonialCard";
import PrivacyHeroSection from "@/modules/guest/privacy/components/organisms/privacyHeroSection";

export default function Home() {
  return (
    <main>
      {/* <MapSearchSection /> */}
      <PrivacyHeroSection/>
  	  <SpecialDevelpoersSec />	
      <ReviewSection />
      <TestimonialCard />
    </main>
  )
}
