import { BRAND_NAME } from "@/lib/brand";
import { cn } from "@/lib/utils";
import emblemPng from "@/assets/brand/emblem.png";
import { BrandName, type BrandNameProps } from "./BrandName";

type BrandMarkProps = BrandNameProps & {
  dashClassName?: string;
  brandClassName?: string;
  /** `text` renders the compact wordmark; all other variants render the full emblem. */
  variant?: "text" | "icon" | "iconText" | "logo";
  iconClassName?: string;
  markClassName?: string;
  logoClassName?: string;
};

const emblemSizeClasses: Record<NonNullable<BrandNameProps["size"]>, string> = {
  xs: "h-7 w-auto",
  sm: "h-10 w-auto",
  md: "h-14 w-auto",
  lg: "h-20 w-auto",
  xl: "h-24 w-auto",
  "2xl": "h-28 w-auto sm:h-32",
  inherit: "h-full w-auto",
};

export function BrandMark({
  className,
  dashClassName,
  brandClassName,
  markClassName,
  size = "sm",
  layout = "stacked",
  variant = "logo",
  ...brandProps
}: BrandMarkProps) {
  if (variant !== "text") {
    return (
      <span className={cn("inline-flex shrink-0 items-center", className)} role="img" aria-label={BRAND_NAME}>
        <img
          src={emblemPng}
          alt=""
          className={cn("block object-contain", emblemSizeClasses[size], markClassName)}
          aria-hidden
        />
      </span>
    );
  }

  return (
    <span
      className={cn("inline-flex items-center gap-2 sm:gap-3", className)}
      role="img"
      aria-label={BRAND_NAME}
    >
      <span className={cn("text-foreground/25 select-none leading-none", dashClassName)} aria-hidden>
        —
      </span>
      <BrandName size={size} layout={layout} className={brandClassName} {...brandProps} />
      <span className={cn("text-foreground/25 select-none leading-none", dashClassName)} aria-hidden>
        —
      </span>
    </span>
  );
}
