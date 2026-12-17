/**
 * Every circular icon control on the site — carousel arrows, the expand/collapse
 * toggle, the menu trigger, the sheet close button — shares one shape and one
 * hover response: the border deepens and the surface takes the sky accent. Shape,
 * colour, and motion live here so the controls cannot drift apart.
 */
export const iconControl =
  "grid shrink-0 place-items-center rounded-full border transition-colors duration-200";

/**
 * Controls that react to their own pointer: carousel arrows, the menu trigger,
 * the sheet close button.
 */
export const iconControlTone = {
  /* Cream and white pages. */
  light:
    "border-primary/25 bg-background text-primary hover:border-primary/55 hover:bg-secondary hover:text-primary",
  /* Brown panels, where the icon must invert. */
  wine: "border-primary-foreground/40 text-primary-foreground hover:border-primary-foreground/75 hover:bg-primary-foreground/15",
} as const;

/**
 * Controls that sit inside a row which is itself the hover target, such as an
 * accordion header: the control lights up from anywhere along its row.
 */
export const iconControlRowTone = {
  light:
    "border-primary/25 bg-background text-primary group-hover:border-primary/55 group-hover:bg-secondary group-hover:text-primary",
  wine: "border-primary-foreground/40 text-primary-foreground group-hover:border-primary-foreground/75 group-hover:bg-primary-foreground/15",
} as const;
