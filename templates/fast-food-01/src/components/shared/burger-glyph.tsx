// Filled burger used as the separator inside the scrolling slogan strips.
export function BurgerGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M3.5 10C3.5 6.4 7.3 3.5 12 3.5s8.5 2.9 8.5 6.5Z" />
      <rect x="2.5" y="11.2" width="19" height="2.8" rx="1.4" />
      <rect x="3.5" y="15" width="17" height="5.5" rx="2.75" />
    </svg>
  );
}
