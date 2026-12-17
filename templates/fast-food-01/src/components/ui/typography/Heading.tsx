import type {ComponentPropsWithoutRef} from "react";
import {cva} from "class-variance-authority";

import {cn} from "@/lib/utils";
import {typographyWeightVariants, type TypographyWeight} from "./weights";

const headingVariants = cva("font-heading text-inherit", {
  variants: {
    variant: {
      "display-lg": "type-display",
      "display-md": "type-h1",
      "title-xl": "type-h2",
      "title-lg": "type-h3",
      "title-md": "type-h4",
      "title-sm": "type-h6",
    },
    weight: typographyWeightVariants,
  },
  defaultVariants: {weight: "medium"},
});

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingVariant = "display-lg" | "display-md" | "title-xl" | "title-lg" | "title-md" | "title-sm";

type HeadingProps = ComponentPropsWithoutRef<"h1"> & {
  level: HeadingLevel;
  variant: HeadingVariant;
  weight?: TypographyWeight;
};

export function Heading({level, variant, weight, className, ...props}: HeadingProps) {
  const classNames = cn(headingVariants({variant, weight}), className);

  switch (level) {
    case 1:
      return <h1 {...props} className={classNames} />;
    case 2:
      return <h2 {...props} className={classNames} />;
    case 3:
      return <h3 {...props} className={classNames} />;
    case 4:
      return <h4 {...props} className={classNames} />;
    case 5:
      return <h5 {...props} className={classNames} />;
    case 6:
      return <h6 {...props} className={classNames} />;
  }
}
