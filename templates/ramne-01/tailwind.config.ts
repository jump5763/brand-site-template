import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

// Keep hex tokens intact while supporting Tailwind opacity modifiers.
const color = (token: string) =>
  `color-mix(in srgb, var(--${token}) calc(<alpha-value> * 100%), transparent)`;

const bodyFontFamily = [
  "var(--font-typography)",
  "ui-sans-serif",
  "system-ui",
  "sans-serif",
];

export default {
  darkMode: ["class"],
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      ...defaultTheme.screens,
      "mobile-xs": { max: "430px" },
      /* Shared breakpoints: Tablet 768-1279, Desktop >= 1280. */
      tablet: "768px",
      desktop: "1280px",
      wide: "1440px",
    },
    extend: {
      fontFamily: {
        sans: bodyFontFamily,
        body: bodyFontFamily,
        heading: ["var(--font-heading)", "ui-serif", "Georgia", "serif"],
      },
      colors: {
        background: color("background"),
        foreground: color("foreground"),
        card: { DEFAULT: color("card"), foreground: color("card-foreground") },
        popover: { DEFAULT: color("popover"), foreground: color("popover-foreground") },
        primary: { DEFAULT: color("primary"), foreground: color("primary-foreground") },
        secondary: { DEFAULT: color("secondary"), foreground: color("secondary-foreground") },
        muted: { DEFAULT: color("muted"), foreground: color("muted-foreground") },
        /* Solid support text tones for AA-compliant secondary copy. */
        soft: color("text-soft"),
        "soft-inverse": color("text-soft-inverse"),
        accent: { DEFAULT: color("accent"), foreground: color("accent-foreground") },
        destructive: { DEFAULT: color("destructive"), foreground: color("destructive-foreground") },
        border: color("border"),
        input: color("input"),
        ring: color("ring"),
        chart: {
          "1": color("chart-1"),
          "2": color("chart-2"),
          "3": color("chart-3"),
          "4": color("chart-4"),
          "5": color("chart-5"),
        },
        sidebar: {
          DEFAULT: color("sidebar-background"),
          foreground: color("sidebar-foreground"),
          primary: color("sidebar-primary"),
          "primary-foreground": color("sidebar-primary-foreground"),
          accent: color("sidebar-accent"),
          "accent-foreground": color("sidebar-accent-foreground"),
          border: color("sidebar-border"),
          ring: color("sidebar-ring"),
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      /* One shared motion scale: 160ms for control feedback, 180ms for image
         and answer changes, 200ms for text reveals, 220ms for panels. */
      transitionDuration: {
        DEFAULT: "160ms",
        control: "160ms",
        media: "180ms",
        reveal: "200ms",
        panel: "220ms",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        /* Hero entrances move and fade only; the start state is held by
           `backwards` so nothing stays hidden once the animation ends. */
        "hero-panel": {
          from: { transform: "translateY(8px)" },
          to: { transform: "translateY(0)" },
        },
        "hero-reveal": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "answer-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        /* A newly selected photograph fades in over the frame it replaces. */
        "image-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        /* The gallery hero drifts one full row width, then restarts exactly
           where its second copy begins, so the loop has no seam. */
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 180ms ease-out",
        "accordion-up": "accordion-up 180ms ease-out",
        "hero-panel": "hero-panel 220ms ease-out backwards",
        "hero-reveal": "hero-reveal 200ms ease-out backwards",
        "answer-in": "answer-in 180ms ease-out both",
        "image-in": "image-in 180ms ease-out both",
        "marquee-slow": "marquee 80s linear infinite",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    /* Hover styling only reaches devices that can actually hover. */
    ({ addVariant }: { addVariant: (name: string, definition: string) => void }) => {
      addVariant("hover", "@media (hover: hover) and (pointer: fine) { &:hover }");
    },
  ],
} satisfies Config;
