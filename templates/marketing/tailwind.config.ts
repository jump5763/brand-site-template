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
      tablet: "769px",
      desktop: "1024px",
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
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        marquee: {
          "0%": {
            transform: "translateX(0)",
          },
          "100%": {
            transform: "translateX(-50%)",
          },
        },
        "cu-float": {
          "0%, 100%": {
            transform: "translate3d(0, 0, 0) rotate(0deg)",
          },
          "50%": {
            transform:
              "translate3d(calc(var(--cu-drift-x, 2px) * var(--cu-amp, 1)), calc(var(--cu-float-y, -7px) * var(--cu-amp, 1)), 0) rotate(calc(var(--cu-float-r, 0.35deg) * var(--cu-amp, 1)))",
          },
        },
        "cu-card-in": {
          "0%": {
            opacity: "0",
            transform: "translate3d(0, 12px, 0) scale(0.96)",
          },
          "100%": {
            opacity: "1",
            transform: "translate3d(0, 0, 0) scale(1)",
          },
        },
        "cu-rise": {
          "0%": {
            opacity: "0",
            transform: "translate3d(0, 14px, 0)",
          },
          "100%": {
            opacity: "1",
            transform: "translate3d(0, 0, 0)",
          },
        },
        "cu-fade": {
          "0%": {
            opacity: "0",
            transform: "translate3d(0, 8px, 0)",
          },
          "100%": {
            opacity: "1",
            transform: "translate3d(0, 0, 0)",
          },
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        marquee: "marquee 32s linear infinite",
        "cu-float":
          "cu-float var(--cu-float-duration, 7s) ease-in-out var(--cu-float-delay, 0s) infinite",
        "cu-card-in":
          "cu-card-in 760ms cubic-bezier(0.22, 1, 0.36, 1) var(--cu-enter-delay, 0ms) both",
        "cu-rise":
          "cu-rise 800ms cubic-bezier(0.22, 1, 0.36, 1) var(--cu-enter-delay, 120ms) both",
        "cu-fade": "cu-fade 700ms ease-out var(--cu-enter-delay, 0ms) both"
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
