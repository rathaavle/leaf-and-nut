import type { ScoreState } from "../lib/gameTypes";

interface RoundInfoProps {
  round: number;
  scores: ScoreState;
}

export function RoundInfo({ round, scores }: RoundInfoProps) {
  return (
    <div className="wooden-panel rounded-sm px-6 py-3 w-full max-w-2xl mx-auto overflow-x-hidden">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        {/* Round counter */}
        <div className="flex flex-col items-center gap-1">
          <span className="font-vt323 text-[#FFD66B] text-base tracking-widest uppercase">
            Round
          </span>
          <span className="font-pixel text-cream text-lg leading-none">
            {round}
          </span>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px self-stretch bg-[#5A3520]" />

        {/* Scores */}
        <div className="flex items-center gap-6 flex-1 justify-center">
          {/* LEAF score */}
          <div className="flex flex-col items-center gap-1">
            <span className="font-vt323 text-leaf-green text-base tracking-widest">
              LEAF
            </span>
            <span className="font-pixel text-cream text-lg leading-none">
              {scores.X}
            </span>
          </div>

          {/* Draws */}
          <div className="flex flex-col items-center gap-1">
            <span className="font-vt323 text-[#FFD66B] text-base tracking-widest">
              DRAWS
            </span>
            <span className="font-pixel text-cream text-lg leading-none">
              {scores.draws}
            </span>
          </div>

          {/* NUT score */}
          <div className="flex flex-col items-center gap-1">
            <span className="font-vt323 text-acorn-brown text-base tracking-widest">
              NUT
            </span>
            <span className="font-pixel text-cream text-lg leading-none">
              {scores.O}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
