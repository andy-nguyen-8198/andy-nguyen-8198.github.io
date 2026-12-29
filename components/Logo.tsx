/** The letter A wearing Andy's glasses. app/icon.svg is the same drawing on a dark tile. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="6 6 52 52" className={className} aria-hidden="true" strokeLinejoin="round">
      <path d="M14 53 32 11l18 42" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
      <g className="fill-bg stroke-ember" strokeWidth="4">
        <rect x="10" y="29" width="19" height="14" rx="4" />
        <rect x="35" y="29" width="19" height="14" rx="4" />
        <path d="M29 34h6" />
      </g>
    </svg>
  );
}
