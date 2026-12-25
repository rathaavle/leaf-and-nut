import type { Player } from "../lib/gameTypes";
import Image from "next/image";

interface PlayerCardProps {
  player: Player;
  score: number;
  isActive: boolean;
  isWinner: boolean;
  /** Compact horizontal layout for mobile side-by-side display */
  compact?: boolean;
}

const PLAYER_CONFIG = {
  X: {
    name: "LEAF",
    colorClass: "text-leaf-green",
    activeGlowClass: "player-card-active",
    winnerBorderColor: "#A5D65B",
  },
  O: {
    name: "NUT",
    colorClass: "text-acorn-brown",
    activeGlowClass: "player-card-active-nut",
    winnerBorderColor: "#A96E3B",
  },
} as const;

export function PlayerCard({
  player,
  score,
  isActive,
  isWinner,
  compact = false,
}: PlayerCardProps) {
  const config = PLAYER_CONFIG[player];

  if (compact) {
    return (
      <div
        className={[
          "wooden-panel rounded-sm flex flex-row items-center gap-2 px-3 py-2 w-full",
          isActive && !isWinner
            ? `${config.activeGlowClass} motion-reduce:shadow-none`
            : "",
          isWinner ? "ring-2 ring-offset-1 ring-offset-transparent" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={
          isWinner
            ? { outline: `2px solid ${config.winnerBorderColor}` }
            : undefined
        }
        aria-label={`${config.name} player card${isActive ? ", active" : ""}${isWinner ? ", winner" : ""}`}
      >
        {/* Character artwork — small */}
        <div
          className={[
            "flex-shrink-0 flex items-center justify-center w-10 h-10",
            isWinner ? "winning-pulse" : "",
            isActive && !isWinner
              ? "animate-pulse motion-reduce:animate-none"
              : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-hidden="true"
        >
          <Image
            src={
              player === "X"
                ? "/assets/characters/leaf_noBg.png"
                : "/assets/characters/nut_noBg.png"
            }
            alt={player === "X" ? "Leaf character" : "Nut character"}
            width={40}
            height={40}
            className="object-contain w-full h-full"
          />
        </div>

        {/* Name + score */}
        <div className="flex flex-col items-start gap-0.5 min-w-0">
          <span
            className={`font-pixel text-xs tracking-widest ${config.colorClass} drop-shadow-[1px_1px_0_#000] leading-none`}
          >
            {config.name}
          </span>
          <span className="font-pixel text-cream text-base leading-none">
            {score}
          </span>
          <span className="font-vt323 text-xs tracking-wider leading-none">
            {isWinner ? (
              <span className={`${config.colorClass} uppercase`}>Winner!</span>
            ) : isActive ? (
              <span className="text-cream uppercase">Your Turn</span>
            ) : (
              <span className="text-[#81502F] uppercase">Waiting</span>
            )}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={[
        "wooden-panel rounded-sm flex flex-col items-center gap-3 px-4 py-5 h-full",
        isActive && !isWinner
          ? `${config.activeGlowClass} motion-reduce:shadow-none`
          : "",
        isWinner ? "ring-2 ring-offset-1 ring-offset-transparent" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={
        isWinner
          ? { outline: `2px solid ${config.winnerBorderColor}` }
          : undefined
      }
      aria-label={`${config.name} player card${isActive ? ", active" : ""}${isWinner ? ", winner" : ""}`}
    >
      {/* Player name */}
      <h2
        className={`font-pixel text-sm tracking-widest ${config.colorClass} drop-shadow-[1px_1px_0_#000]`}
      >
        {config.name}
      </h2>

      {/* Character artwork */}
      <div
        className={[
          "flex items-center justify-center w-35 h-35 rounded-sm",
          isWinner ? "winning-pulse" : "",
          isActive && !isWinner
            ? "animate-pulse motion-reduce:animate-none"
            : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-hidden="true"
      >
        <Image
          src={
            player === "X"
              ? "/assets/characters/leaf_noBg.png"
              : "/assets/characters/nut_noBg.png"
          }
          alt={player === "X" ? "Leaf character" : "Nut character"}
          width={64}
          height={64}
          className="object-contain w-full h-full"
        />
      </div>

      {/* Win count */}
      <div className="flex flex-col items-center gap-1">
        <span className="font-vt323 text-[#FFD66B] text-sm tracking-widest uppercase">
          Wins
        </span>
        <span className="font-pixel text-cream text-xl leading-none">
          {score}
        </span>
      </div>

      {/* Status label */}
      <div className="font-vt323 text-sm tracking-wider">
        {isWinner ? (
          <span className={`${config.colorClass} uppercase`}>Winner!</span>
        ) : isActive ? (
          <span className="text-cream uppercase">Your Turn</span>
        ) : (
          <span className="text-[#81502F] uppercase">Waiting</span>
        )}
      </div>
    </div>
  );
}
