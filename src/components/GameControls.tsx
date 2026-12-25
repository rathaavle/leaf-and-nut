interface GameControlsProps {
  onNewGame: () => void;
  onResetScore: () => void;
}

export function GameControls({ onNewGame, onResetScore }: GameControlsProps) {
  return (
    <div className="flex gap-4 flex-wrap justify-center w-full max-w-2xl mx-auto px-4">
      <button
        type="button"
        onClick={onNewGame}
        aria-label="Start a new game, scores are preserved"
        className={[
          "wooden-panel rounded-sm",
          "font-pixel text-cream text-xs sm:text-sm tracking-widest",
          "px-6 py-3",
          // Minimum 44px touch target
          "min-h-[44px] min-w-[44px]",
          // Hover effects
          "hover:-translate-y-px hover:brightness-110",
          "motion-reduce:hover:translate-y-0",
          // Focus ring
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD66B] focus-visible:ring-offset-1",
          "transition-transform duration-150 ease-out",
          "cursor-pointer",
        ].join(" ")}
      >
        NEW GAME
      </button>

      <button
        type="button"
        onClick={onResetScore}
        aria-label="Reset all scores and round counter to zero"
        className={[
          "wooden-panel rounded-sm",
          "font-pixel text-cream text-xs sm:text-sm tracking-widest",
          "px-6 py-3",
          // Minimum 44px touch target
          "min-h-[44px] min-w-[44px]",
          // Hover effects
          "hover:-translate-y-px hover:brightness-110",
          "motion-reduce:hover:translate-y-0",
          // Focus ring
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD66B] focus-visible:ring-offset-1",
          "transition-transform duration-150 ease-out",
          "cursor-pointer",
        ].join(" ")}
      >
        RESET SCORE
      </button>
    </div>
  );
}
