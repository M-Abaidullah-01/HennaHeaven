import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { cx } from "@/lib/utils";

type BrandMarkProps = {
  compact?: boolean;
  variant?: "horizontal" | "mark" | "light" | "primary";
  className?: string;
};

const logoByVariant = {
  horizontal: {
    src: "/logo-horizontal.svg",
    width: 248,
    height: 54,
    className: "h-auto w-[188px] sm:w-[212px] lg:w-[226px] xl:w-[238px]",
  },
  mark: {
    src: "/logo-mark.svg",
    width: 64,
    height: 64,
    className: "size-12",
  },
  light: {
    src: "/logo-light.svg",
    width: 260,
    height: 309,
    className: "h-auto w-[206px] sm:w-[230px]",
  },
  primary: {
    src: "/logo-primary.svg",
    width: 220,
    height: 262,
    className: "h-auto w-[170px] sm:w-[190px]",
  },
};

export function BrandMark({
  compact = false,
  variant,
  className,
}: BrandMarkProps) {
  const selected = logoByVariant[variant ?? (compact ? "mark" : "horizontal")];

  return (
    <span
      className={cx(className ?? "inline-flex", "items-center")}
      aria-label={siteConfig.brand}
    >
      <Image
        src={selected.src}
        width={selected.width}
        height={selected.height}
        unoptimized
        alt={compact || variant === "mark" ? "Henna Heaven HH monogram logo" : "Henna Heaven logo"}
        className={cx("block max-w-full object-contain", selected.className)}
      />
    </span>
  );
}
