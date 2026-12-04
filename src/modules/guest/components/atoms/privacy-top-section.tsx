
import type {
    LegalDocumentBadgeProps,
    PrivacyContentLinkProps,
} from "@/modules/guest/types/privacy.types";

export function PrivacyTopSectionAtoms({
                                           children,
                                       }: LegalDocumentBadgeProps) {
    return (
        <span
            className="
                inline-flex items-center justify-center
                whitespace-nowrap
                rounded-full
                border border-[var(--gold-dark-active)]
                px-4 py-2
                text-xs font-bold
                text-[var(--gold-dark)]
                font-sans
                backdrop-blur-lg
                transition-all duration-500
            "
        >
            {children}
        </span>
    );
}

export function PrivacyContentLink({
                                       children,
                                       href,
                                   }: PrivacyContentLinkProps) {
    return (
        <a
            href={href}
            className="
                flex
                rounded-[10px]
                border border-[var(--gold-light-active)]
                bg-[var(--gold)]
                px-1 py-3
               text-right

                text-sm font-medium
                text-[var(--blue-dark)]
                transition-colors duration-300
                hover:bg-[var(--gold-light)]
            "
        >
            {children}
        </a>
    );
}
