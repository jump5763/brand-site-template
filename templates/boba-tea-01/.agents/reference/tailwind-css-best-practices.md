# Project Styling

Read for JSX classes, typography, theme, or layout changes. Authorities: [Tailwind config](../../tailwind.config.ts), [shared CSS](../../src/app/globals.css), and [theme adapter](../../src/site-schema/runtime/apply-theme.tsx).

## Theme and typography

- Rendering follows Schema theme -> themeToCssVariables -> CSS variables -> configured utilities. UI helpers consume props/tokens; route/runtime orchestration may read Schema.
- Use declared semantic colors. Theme-dependent colors must not become fixed copied brand colors.
- Use color opacity modifiers such as `bg-primary/90`. In direct CSS/SVG, use `var(--primary)` without rgb()/hsl() wrappers.
- font-body/font-sans use `--font-typography`; font-heading uses `--font-heading`. font-display is not configured, and font-serif retains Tailwind's default serif stack.
- Use Body for reusable body scales and SectionHeader.descriptionSize for descriptions. Keep layout/color overrides separate; repeated new scales belong in compatible shared variants.
- Semantic levels follow the [heading rules](html-heading-hierarchy-standard.md), not font size. Custom Hero/editorial sizes may remain when presets do not fit.

## Site fonts

The blank starter uses system fonts. Each site snapshot registers only its own fonts in [apply-theme.tsx](../../src/site-schema/runtime/apply-theme.tsx); the shared `fontName` enum in the [core contract](../../src/site-schema/contracts/site-schema.schema.json) lists supported choices for both `theme.fonts.heading` and `theme.fonts.typography`.

- To select an existing font, edit those fields in `current.json` and validate the site.
- To add a Google font, declare it once at module scope in apply-theme.tsx with a static named import and literal loader options. Add its `style.fontFamily` to the existing `fonts` map and its name to `$defs.fontName.enum`, then run schema:generate before typechecking. The generated `FontName` type checks that every supported choice has an implementation. Update current.json to select it; do not hand-edit generated files.
- Use `next/font/google` by default, `display: "swap"`, and the weights, styles, and preload subsets needed by the site's content. Keep default preloading for fonts used by global body text or first-screen headings. Remove unused font imports, declarations, and enum entries when replacing them. Chinese and other scripts need an appropriate font and fallback; `subsets: ["latin"]` alone does not establish language coverage.
- Google font files are fetched during compilation and served as site assets. Font builds therefore need access to Google Fonts. Use `next/font/local` only when the project supplies a required font unavailable from Google Fonts.
- Continue using the existing semantic CSS variables and utilities. No additional font registry, variable classes, client state, or Effects are needed. Site Schema selects registered names; it never executes font imports or loader options.

For example, after adding `Inter` to the contract enum and regenerating types, extend apply-theme.tsx with:

```ts
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const fonts = {
  "System Sans": "ui-sans-serif, system-ui, sans-serif",
  "System Serif": "ui-serif, Georgia, serif",
  Inter: inter.style.fontFamily,
} as const satisfies Record<FontName, string>;
```

Keep the existing type imports and themeToCssVariables function. Follow the font-registration row in the [validation matrix](validation.md), including browser checks of actual font loading and heading/body choices.

## Breakpoints and layout

Base utilities apply at every width unless overridden. The config retains default screens, including sm/md, and adds:

| Site variant | Boundary |
| --- | --- |
| mobile-xs | <=430px |
| tablet | >=769px |
| desktop | >=1024px |
| wide | >=1440px |

Prefer site variants for new site layouts; preserve intentional primitive breakpoints. Do not replace tablet with 768px or invent equivalent ad hoc boundaries. CSS queries must match the chosen configured boundary.

Use [Section/SiteContainer](section-components-standard.md) for matching spacing/gutters. Keep local composition with its owner, avoid double containers, and preserve established stacking scopes and header offsets.

Shared layout values are CSS variables in globals.css: `--site-max-width`, `--site-gutter-x`, `--section-space-y`, and `--section-space-y-spacious`. Adjust these defaults or override them on the owning layout subtree. The tablet media query changes responsive defaults; keep its 769px boundary aligned with the Tailwind configuration.

## Class rules

- Write complete static classes, never fragments such as `bg-${color}-500`. Use ternaries, cn, and finite class maps/CVA as appropriate; do not add CVA for a trivial branch.
- Components adding defaults merge `cn(defaultClasses, className)`. Written token order alone is not CSS conflict resolution.
- Prefer tokens/variants. Arbitrary values suit unique geometry, variable bridges, or unsupported design requirements; promote repeated values only when responsibilities match.
- Utilities come first. globals.css owns base styles, tokens, and minimal shared utilities. Scoped CSS may handle a required selector or layout that utilities express poorly; do not add a parallel styling system or conceal component ownership.
- Define reusable custom animations in `tailwind.config.ts` through `theme.extend.animation`, with their keyframes in `theme.extend.keyframes`.
- Prefer `transform` and `opacity` for animation; avoid animating layout properties such as `width`, `height`, `top`, or `left`.
- Use Tailwind transitions for hover, focus, pressed, expanded, and selected states. 
- Preserve relevant hover/focus/disabled/open/reduced-motion behavior. Replace removed outlines visibly and verify changed overlays/sticky elements together.
- Content scanning covers actual sources, not node_modules, the whole workspace, or generated CSS. Safelist must not compensate for dynamic class fragments.

Use the shared [validation matrix](validation.md); this template has no Storybook command. Do not copy a generic styling checklist into each Skill.
