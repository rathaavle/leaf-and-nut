export function GameHeader() {
  return (
    <header className="w-full flex flex-col items-center py-6 px-4">
      {/* Wooden sign panel */}
      <div className="wooden-panel rounded-sm px-8 py-5 flex flex-col items-center gap-3 w-full max-w-2xl relative">
        {/* Decorative top rope/nail hints */}
        <div className="absolute -top-2 left-8 w-3 h-3 rounded-full bg-[#C4824A] border-2 border-[#5A3520]" />
        <div className="absolute -top-2 right-8 w-3 h-3 rounded-full bg-[#C4824A] border-2 border-[#5A3520]" />

        {/* Woodland accents row */}
        <div className="flex items-center justify-center gap-4 w-full">
          {/* Leaf accent (small) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            aria-hidden="true"
          >
            <rect x="11" y="3" width="2" height="2" fill="#A5D65B" />
            <rect x="10" y="5" width="4" height="2" fill="#A5D65B" />
            <rect x="8"  y="7" width="8" height="2" fill="#A5D65B" />
            <rect x="6"  y="9" width="12" height="2" fill="#A5D65B" />
            <rect x="8"  y="11" width="8" height="2" fill="#A5D65B" />
            <rect x="11" y="13" width="2" height="6" fill="#77A942" />
            <rect x="11" y="7"  width="2" height="8" fill="#77A942" />
          </svg>

          {/* Mushroom accent */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            aria-hidden="true"
          >
            {/* Cap */}
            <rect x="8"  y="4"  width="8"  height="2" fill="#C03030" />
            <rect x="6"  y="6"  width="12" height="4" fill="#C03030" />
            <rect x="4"  y="10" width="16" height="2" fill="#C03030" />
            {/* Spots */}
            <rect x="8"  y="6"  width="2"  height="2" fill="#FFF0CE" />
            <rect x="14" y="8"  width="2"  height="2" fill="#FFF0CE" />
            {/* Stem */}
            <rect x="9"  y="12" width="6"  height="2" fill="#FFF0CE" />
            <rect x="10" y="14" width="4"  height="4" fill="#FFF0CE" />
            {/* Stem base */}
            <rect x="8"  y="18" width="8"  height="2" fill="#D4C0A0" />
          </svg>

          {/* Title */}
          <h1 className="font-pixel text-cream text-lg sm:text-2xl tracking-widest drop-shadow-[2px_2px_0_#000]">
            LEAF &amp; NUT
          </h1>

          {/* Mushroom accent (mirror) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            aria-hidden="true"
          >
            <rect x="8"  y="4"  width="8"  height="2" fill="#C03030" />
            <rect x="6"  y="6"  width="12" height="4" fill="#C03030" />
            <rect x="4"  y="10" width="16" height="2" fill="#C03030" />
            <rect x="14" y="6"  width="2"  height="2" fill="#FFF0CE" />
            <rect x="8"  y="8"  width="2"  height="2" fill="#FFF0CE" />
            <rect x="9"  y="12" width="6"  height="2" fill="#FFF0CE" />
            <rect x="10" y="14" width="4"  height="4" fill="#FFF0CE" />
            <rect x="8"  y="18" width="8"  height="2" fill="#D4C0A0" />
          </svg>

          {/* Acorn accent (small) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            aria-hidden="true"
          >
            <rect x="11" y="1" width="2" height="2" fill="#81502F" />
            <rect x="7"  y="3" width="10" height="4" fill="#81502F" />
            <rect x="7"  y="7" width="10" height="2" fill="#A96E3B" />
            <rect x="7"  y="9" width="10" height="4" fill="#A96E3B" />
            <rect x="9"  y="13" width="6" height="4" fill="#A96E3B" />
            <rect x="11" y="17" width="2" height="2" fill="#A96E3B" />
            <rect x="7"  y="9" width="2"  height="6" fill="#C4894E" />
          </svg>
        </div>

        {/* Subtitle */}
        <p className="font-vt323 text-[#FFD66B] text-xl sm:text-2xl tracking-[0.3em] drop-shadow-[1px_1px_0_#000]">
          WOODLAND TIC-TAC-TOE
        </p>
      </div>
    </header>
  );
}
