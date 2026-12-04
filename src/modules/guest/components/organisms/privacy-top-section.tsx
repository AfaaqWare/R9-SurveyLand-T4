
// Components
import {
    PrivacyTopSectionMolecules,
    PrivacyCommitmentCard,
} from "@/modules/guest/components/molecules/privacy-top-section";

import { PrivacyContentLink } from "@/modules/guest/components/atoms/privacy-top-section";

// Assets
import rectangle from "@/assets/images/Rectangle.png";

// Data
import { privacyTopics } from "@/modules/guest/utils/privacy-page.utils";

export default function PrivacyTopSectionOrganisms() {
    return (
        <>
            {/* Privacy Hero Section */}
            <div
                style={{ backgroundImage: `url(${rectangle.src})` }}
                className="
                    relative
                    flex
                    min-h-[300px]
                    w-full
                    items-center
                    justify-center
                    bg-cover
                    bg-center
                    bg-no-repeat
                    px-4
                    py-10
                "
            >
                {/* Hero Content: Badge, Title, Description */}
                <div className="relative z-10 w-full">
                    <PrivacyTopSectionMolecules />
                </div>
            </div>

            {/* Privacy Document Content Section */}
            <div
                className="
                    w-full
                    bg-[var(--color-bg)]
                    py-[40px] sm:py-[56px]
                "
            >
                <div
                    className="
                        mx-auto
                        w-full
                        max-w-[824px]
                        px-[16px]
                    "
                >
                    {/* Document Contents Title */}
                    <h2
                        className="
                            mb-[28px]
                            text-right
                            text-[22px] sm:text-[24px]
                            font-bold
                            text-[var(--blue-dark)]
                            font-heading
                        "
                    >
                        محتويات الوثيقة
                    </h2>

                    {/* Privacy Topics Links */}
                    <div
                        className="
                            grid
                            grid-cols-1
                            sm:grid-cols-2
                            lg:grid-cols-4
                            gap-[16px] sm:gap-[20px]
                        "
                    >
                        {privacyTopics.map((topic) => (
                            <PrivacyContentLink
                                key={topic.id}
                                href={`#${topic.id}`}
                            >
                                <p className="text-s">
                                    {topic.title}
                                </p>
                            </PrivacyContentLink>
                        ))}
                    </div>

                    {/* Privacy Commitment Card */}
                    <div className="mt-[56px] sm:mt-[64px]">
                        <PrivacyCommitmentCard />
                    </div>
                </div>
            </div>
        </>
    );
}
