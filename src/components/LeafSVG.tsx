export function LeafSVG() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width="48"
      height="48"
      aria-hidden="true"
    >
      {/* Stem */}
      <rect x="22" y="38" width="4" height="6" fill="#77A942" />
      <rect x="20" y="34" width="4" height="4" fill="#77A942" />

      {/* Leaf body — built from pixel blocks */}
      {/* Row 1 (top tip) */}
      <rect x="22" y="6"  width="4" height="4" fill="#A5D65B" />

      {/* Row 2 */}
      <rect x="20" y="10" width="8" height="4" fill="#A5D65B" />

      {/* Row 3 */}
      <rect x="16" y="14" width="16" height="4" fill="#A5D65B" />

      {/* Row 4 */}
      <rect x="12" y="18" width="24" height="4" fill="#A5D65B" />

      {/* Row 5 — widest */}
      <rect x="10" y="22" width="28" height="4" fill="#A5D65B" />

      {/* Row 6 */}
      <rect x="12" y="26" width="24" height="4" fill="#A5D65B" />

      {/* Row 7 (narrowing to stem) */}
      <rect x="18" y="30" width="12" height="4" fill="#A5D65B" />

      {/* Vein — darker shade for pixel-art depth */}
      <rect x="22" y="10" width="4" height="20" fill="#77A942" />

      {/* Left vein branches */}
      <rect x="16" y="16" width="6" height="2" fill="#77A942" />
      <rect x="12" y="22" width="10" height="2" fill="#77A942" />

      {/* Right vein branches */}
      <rect x="26" y="16" width="6" height="2" fill="#77A942" />
      <rect x="26" y="22" width="10" height="2" fill="#77A942" />
    </svg>
  );
}
