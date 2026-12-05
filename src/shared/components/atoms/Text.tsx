import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const textVariants = cva("font-medium", {
  variants: {
    size: {
      xl: "text-(length:--text-body-xl) leading-[1.3]",
      lg: "text-(length:--text-body-lg) leading-[1.42]",
    },
    tone: {
      default: "text-(--color-text-description)",
      gold: "text-(--color-text-gold)",
    },
  },
  defaultVariants: {
    size: "lg",
    tone: "default",
  },
})

type TextElement = "p" | "span" | "div"

type TextProps = ComponentProps<"p"> &
  VariantProps<typeof textVariants> & {
    as?: TextElement
  }

function Text({ as: Tag = "p", size, tone, className, ...props }: TextProps) {
  return <Tag className={cn(textVariants({ size, tone }), className)} {...props} />
}

export { Text, textVariants }