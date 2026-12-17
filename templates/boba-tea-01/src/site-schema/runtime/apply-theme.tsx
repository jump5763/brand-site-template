import type { CSSProperties } from "react";
import { Fraunces } from "next/font/google";
import type { FontName, Theme } from "../generated/types";

/**
 * Recoleta is a licensed display serif, so no webfont files ship with this
 * site. The heading stack therefore asks for an installed or self-hosted
 * "Recoleta" first and renders Fraunces otherwise — the closest free cut
 * (soft, low-contrast terminals) when driven by the SOFT/opsz axis settings in
 * globals.css. Dropping licensed Recoleta files in and adding an @font-face
 * rule is all that is needed to switch over.
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

// Declare site-specific next/font/google fonts here and map their style.fontFamily.
const fonts = {
  "System Sans": "Arial, Helvetica, 'Helvetica Neue', sans-serif",
  "System Serif": "ui-serif, Georgia, serif",
  Recoleta: `Recoleta, "Recoleta Alt", ${fraunces.style.fontFamily}`,
} as const satisfies Record<FontName, string>;

const colorTokens = {
  background: "background",
  foreground: "foreground",
  card: "card",
  cardForeground: "card-foreground",
  popover: "popover",
  popoverForeground: "popover-foreground",
  primary: "primary",
  primaryForeground: "primary-foreground",
  secondary: "secondary",
  secondaryForeground: "secondary-foreground",
  muted: "muted",
  mutedForeground: "muted-foreground",
  accent: "accent",
  accentForeground: "accent-foreground",
  destructive: "destructive",
  destructiveForeground: "destructive-foreground",
  border: "border",
  input: "input",
  ring: "ring",
} as const;

export function themeToCssVariables(theme: Theme): CSSProperties {
  const variables: Record<string, string> = {
    "--font-heading": fonts[theme.fonts.heading],
    "--font-typography": fonts[theme.fonts.typography],
  };
  for (const [key, token] of Object.entries(colorTokens)) {
    variables[`--${token}`] = theme.colors[key as keyof Theme["colors"]];
  }
  return variables;
}
