import PrivacyCommitmentCard from "@/modules/guest/privacy/components/organisms/privacyCommitmentCard";
import PrivacyHeroSection from "@/modules/guest/privacy/components/organisms/privacyHeroSection";
import PrivacyTablesSection from "@/modules/guest/privacy/components/organisms/privacyTablesSection";
function PrivacyPage () {
    return (
        <div>
            <PrivacyHeroSection/>
            <PrivacyTablesSection/>
            <PrivacyCommitmentCard/>
        </div>
    )
}
export default PrivacyPage