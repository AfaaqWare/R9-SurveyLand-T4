
// export default function Home() {
//   return (
//     <div className="flex flex-1 items-center justify-center bg-background px-6 text-center text-foreground">
// 			<p className="text-2xl font-medium">Hi Team 👋
// 				<br />
// 				This is the
// 				<span className="underline">Aqar Road</span>
// 				Project
// 			</p>
			
			
//     </div>
//   )
// }

import { MapSearchSection } from "@/modules/guest/components/organisms/home/MapSearchSection"
import {SpecialDevelpoersSec}  from "@/modules/guest/components/organisms/SpecialDevelpoersSec"
export default function Home() {
  return (
    <main>
      <MapSearchSection />
	  <SpecialDevelpoersSec />	
    </main>
  )
}
