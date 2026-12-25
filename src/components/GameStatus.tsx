import type { GameStatus, Player } from "../lib/gameTypes";

interface GameStatusProps {
  status: GameStatus;
  currentPlayer: Player;
}

const STATUS_MESSAGES: Record<string, string> = {
  "playing-X": "LEAF'S TURN!",
  "playing-O": "NUT'S TURN!",
  "won-X": "LEAF WINS!",
  "won-O": "NUT WINS!",
  "draw-X": "IT'S A DRAW!",
  "draw-O": "IT'S A DRAW!",
};

function getStatusMessage(status: GameStatus, currentPlayer: Player): string {
  return STATUS_MESSAGES[`${status}-${currentPlayer}`] ?? "";
}

export function GameStatus({ status, currentPlayer }: GameStatusProps) {
  const message = getStatusMessage(status, currentPlayer);

  const isWon = status === "won";
  const isDraw = status === "draw";

  const textColor =
    isWon && currentPlayer === "X"
      ? "text-leaf-green"
      : isWon && currentPlayer === "O"
        ? "text-acorn-brown"
        : isDraw
          ? "text-[#FFD66B]"
          : "text-cream";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="w-full max-w-2xl mx-auto flex justify-center"
    >
      <p
        className={[
          "font-pixel tracking-widest drop-shadow-[2px_2px_0_#000]",
          "text-sm sm:text-base",
          "animate-[fadeIn_200ms_ease-in] motion-reduce:animate-none",
          textColor,
        ].join(" ")}
      >
        {message}
      </p>
    </div>
  );
}
