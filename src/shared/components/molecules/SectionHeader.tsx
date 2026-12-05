import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Badge } from "@/shared/components/ui/badge"
import { Title } from "@/shared/components/atoms/Title"
import { Text } from "@/shared/components/atoms/Text"

const sectionHeaderVariants = cva("flex flex-col gap-(--space-xl)", {
  variants: {
    align: {
      start: "items-start text-start",
      center: "items-center text-center",
    },
  },
  defaultVariants: {
    align: "start",
  },
})

type SectionHeaderProps = Omit<ComponentProps<"div">, "title"> &
  VariantProps<typeof sectionHeaderVariants> & {
    title: string
    titleId?: string
    titleAs?: "h1" | "h2"
    badge?: string
    description?: string
  }

function SectionHeader({
  title,
  titleId,
  titleAs = "h2",
  badge,
  description,
  align,
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div className={cn(sectionHeaderVariants({ align }), className)} {...props}>
      {badge && (
        <Badge variant="gold" size="lg">
          {badge}
        </Badge>
      )}
      <Title as={titleAs} id={titleId}>
        {title}
      </Title>
      {description && <Text size="xl">{description}</Text>}
    </div>
  )
}

export { SectionHeader }