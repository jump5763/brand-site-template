import type { CSSProperties } from "react";
import { Jost, League_Gothic } from "next/font/google";
import type { FontName, Theme } from "../generated/types";

// League Gothic carries page titles, section headings and menu categories.
const leagueGothic = League_Gothic({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Jost is the site's geometric sans: the licensed Futura face was not supplied.
const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const fonts = {
  "League Gothic": leagueGothic.style.fontFamily,
  Jost: jost.style.fontFamily,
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
