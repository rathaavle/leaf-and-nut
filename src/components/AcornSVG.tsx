export function AcornSVG() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width="48"
      height="48"
      aria-hidden="true"
    >
      {/* Stem */}
      <rect x="22" y="2"  width="4" height="4" fill="#81502F" />
      <rect x="20" y="6"  width="8" height="2" fill="#81502F" />

      {/* Cap top row */}
      <rect x="14" y="8"  width="20" height="4" fill="#81502F" />

      {/* Cap main band */}
      <rect x="10" y="12" width="28" height="6" fill="#81502F" />

      {/* Cap / body divider row (slightly lighter) */}
      <rect x="10" y="18" width="28" height="2" fill="#A96E3B" />

      {/* Body — rows building the rounded acorn shape */}
      {/* Row 1 */}
      <rect x="10" y="20" width="28" height="4" fill="#A96E3B" />

      {/* Row 2 */}
      <rect x="10" y="24" width="28" height="4" fill="#A96E3B" />

      {/* Row 3 */}
      <rect x="12" y="28" width="24" height="4" fill="#A96E3B" />

      {/* Row 4 */}
      <rect x="14" y="32" width="20" height="4" fill="#A96E3B" />

      {/* Row 5 */}
      <rect x="18" y="36" width="12" height="4" fill="#A96E3B" />

      {/* Row 6 (bottom tip) */}
      <rect x="20" y="40" width="8"  height="4" fill="#A96E3B" />

      {/* Highlight on the left side of the body for depth */}
      <rect x="12" y="22" width="4" height="10" fill="#C4894E" />
    </svg>
  );
}
