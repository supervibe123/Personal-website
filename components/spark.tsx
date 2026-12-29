/** A three-bar chart glyph used as the typographic separator across the site. */
export function Spark({ className = "spark" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} focusable="false" viewBox="0 0 30 30">
      <rect height="18" width="8" x="0" y="12" />
      <rect height="30" width="8" x="11" y="0" />
      <rect height="23" width="8" x="22" y="7" />
    </svg>
  );
}
