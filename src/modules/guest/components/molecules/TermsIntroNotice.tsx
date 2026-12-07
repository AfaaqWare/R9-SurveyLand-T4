import { cn } from "@/lib/utils";
import { Text } from "@/shared/components/atoms/Text";
import type { TermsIntroNoticeProps } from "@/modules/guest/types/types";

// Renders the legal agreement notice box with a gold start-side accent bar.
export default function TermsIntroNotice({
  text,
  className,
}: TermsIntroNoticeProps) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-[969px] items-stretch overflow-hidden rounded-lg ds-bg-form md:min-h-[188px]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="w-2 shrink-0 rounded-s-xl ds-bg-primary"
      />
      <div className="flex flex-1 items-center p-5 sm:p-6">
        <Text className="text-start text-[18px] leading-[34px] font-semibold text-secondary sm:text-[20px] sm:leading-[38px] lg:text-[22px] lg:leading-[40px] ds-text-secondary-brand">
          {text}
        </Text>
      </div>
    </div>
  );
}
