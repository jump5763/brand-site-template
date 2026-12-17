import { Cherry, CircleDot, Citrus, CupSoda, Drumstick, Sparkles, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export type StickerIcon =
  | "cup"
  | "drumstick"
  | "sparkle"
  | "cherry"
  | "citrus"
  | "star"
  | "pearl";

const iconMap = {
  cup: CupSoda,
  drumstick: Drumstick,
  sparkle: Sparkles,
  cherry: Cherry,
  citrus: Citrus,
  star: Star,
  pearl: CircleDot,
} as const;

export type StickerProps = {
  icon: StickerIcon;
  className?: string;
  /** Purely decorative marks stay hidden from assistive technology. */
  label?: string;
  tone?: "ivory" | "sky" | "wine";
  size?: "sm" | "md" | "lg";
  rotate?: number;
};

const toneClasses = {
  ivory: "bg-background text-primary border-primary/25",
  sky: "bg-secondary text-primary border-primary/20",
  wine: "bg-primary text-secondary border-background/40",
} as const;

const sizeClasses = {
  sm: "size-14 [&>svg]:size-6",
  md: "size-[72px] [&>svg]:size-8",
  lg: "size-24 [&>svg]:size-11",
} as const;

export function Sticker({
  icon,
  className,
  label,
  tone = "ivory",
  size = "md",
  rotate = -6,
}: StickerProps) {
  const Icon = iconMap[icon];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full border-2 shadow-[0_4px_0_0_rgba(84,31,3,0.12)]",
        toneClasses[tone],
        sizeClasses[size],
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <Icon strokeWidth={1.5} />
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  );
}
