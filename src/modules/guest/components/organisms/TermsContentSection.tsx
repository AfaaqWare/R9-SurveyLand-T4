import TermCard from "@/modules/guest/components/molecules/TermCard";
import TermsIntroNotice from "@/modules/guest/components/molecules/TermsIntroNotice";
import TermsLegalCta from "@/modules/guest/components/molecules/TermsLegalCta";
import {
  TERMS_INTRO_NOTICE,
  TERMS_LEGAL_CTA,
  TERMS_LIST,
} from "@/modules/guest/utils/data";

// Composes the Terms and Conditions notice, numbered cards, and legal CTA banner.
export default function TermsContentSection() {
  return (
    <section aria-label="الشروط والأحكام" className="w-full ds-bg-primary-300 py-10 md:py-14">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-4 sm:px-6 md:gap-12 xl:px-0">
        {/* Intro legal notice */}
        <TermsIntroNotice text={TERMS_INTRO_NOTICE} />

        {/* Numbered terms cards */}
        <ol className="flex flex-col gap-6 md:gap-7">
          {TERMS_LIST.map((term) => (
            <li key={term.id}>
              <TermCard
                number={term.number}
                title={term.title}
                description={term.description}
              />
            </li>
          ))}
        </ol>

        {/* Bottom legal inquiry CTA */}
        <TermsLegalCta
          title={TERMS_LEGAL_CTA.title}
          subtitle={TERMS_LEGAL_CTA.subtitle}
          buttonLabel={TERMS_LEGAL_CTA.buttonLabel}
        />
      </div>
    </section>
  );
}
