import NextImage from "next/image"
import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/shared/components/ui/card"
import { Badge } from "@/shared/components/ui/badge"
import { Button } from "@/shared/components/ui/button"
import { Icon } from "@/shared/components/atoms/Icon"
import { Title } from "@/shared/components/atoms/Title"
import { Text } from "@/shared/components/atoms/Text"
import {
  AreaIcon,
  BadgeCheckIcon,
  BathIcon,
  BedIcon,
  HeartIcon,
  MapPinIcon,
} from "@/assets/icons/icons"
import { formatNumber } from "@/shared/utils/format"
import type { PropertyCardProps } from "@/shared/types/types"
import { PropertySpec } from "./PropertySpec"

const DEFAULT_IMAGE_SIZES = "(min-width: 1024px) 394px, (min-width: 640px) 50vw, 100vw"



function PropertyCard({
  property,
  href,
  onFavoriteToggle,
  imageSizes = DEFAULT_IMAGE_SIZES,
  className,
  ...props
}: PropertyCardProps) {
  const t = useTranslations("properties.propertyCard")
  const locale = useLocale()
  const { id, title, imageUrl, location, price, pricePeriod, bedrooms, bathrooms, areaSqm, isVerified, isFavorite } =
    property

  return (
    <Card variant="property" className={cn("relative h-full", className)} {...props}>
      <div className="relative h-64 shrink-0">
        <NextImage src={imageUrl} alt="" fill sizes={imageSizes} className="object-cover" />

        <div className="absolute inset-x-2 top-2.5 flex items-start justify-between">
          {onFavoriteToggle && (
            <Button
              variant="icon-soft"
              size="icon-xl"
              aria-pressed={isFavorite}
              aria-label={t("favorite", { title })}
              onClick={() => onFavoriteToggle(id)}
              className="relative z-10"
            >
              <HeartIcon aria-hidden="true" fill={isFavorite ? "currentColor" : "none"} />
            </Button>
          )}

          {isVerified && (
            <Badge variant="verified" size="sm" className="ms-auto">
              <BadgeCheckIcon aria-hidden="true" />
              {t("verified")}
            </Badge>
          )}
        </div>

        <Badge variant="price" size="md" className="absolute inset-s-2 bottom-2">
          {t("price", { amount: formatNumber(price, locale), period: pricePeriod })}
        </Badge>
      </div>

            <CardContent className="mt-(--space-md) flex flex-col gap-(--space-md) p-(--space-lg) px-(--space-md)">

        <Title as="h2" size="sm" className="line-clamp-1">
          <Link
            href={href}
            className="outline-none after:absolute after:inset-0 after:rounded-(--radius-card) focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
          >
            {title}
          </Link>
        </Title>

        <Text size="md" weight="semibold" className="flex items-center gap-(--space-xs)">
          <Icon icon={MapPinIcon} size="md" />
          {location.area}
        </Text>

        <ul aria-label={t("specsLabel")} className="flex flex-wrap items-center gap-3">
          <PropertySpec icon={BathIcon} label={t("bathrooms", { count: bathrooms })} />
          <PropertySpec icon={BedIcon} label={t("bedrooms", { count: bedrooms })} />
          <PropertySpec icon={AreaIcon} label={t("area", { value: formatNumber(areaSqm, locale) })} />
        </ul>
      </CardContent>
    </Card>
  )
}

export { PropertyCard }