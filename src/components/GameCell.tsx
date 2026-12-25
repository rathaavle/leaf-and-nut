import type { CellValue } from "../lib/gameTypes";
import Image from "next/image";

interface GameCellProps {
  value: CellValue;
  isWinning: boolean;
  onClick: () => void;
  disabled: boolean;
  index: number;
}

function getAriaLabel(
  index: number,
  value: CellValue,
  isWinning: boolean,
): string {
  const cellNumber = index + 1;
  if (value === null) return `Cell ${cellNumber}, empty`;
  const symbol = value === "X" ? "Leaf" : "Acorn";
  return isWinning
    ? `Cell ${cellNumber}, ${symbol}, winning`
    : `Cell ${cellNumber}, ${symbol}`;
}

export function GameCell({
  value,
  isWinning,
  onClick,
  disabled,
  index,
}: GameCellProps) {
  const isEmpty = value === null;
  const isClickable = !disabled && isEmpty;

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (isClickable) onClick();
    }
  }

  return (
    <div
      role="button"
      aria-label={getAriaLabel(index, value, isWinning)}
      aria-disabled={!isClickable}
      tabIndex={disabled ? -1 : 0}
      onClick={isClickable ? onClick : undefined}
      onKeyDown={handleKeyDown}
      className={[
        "pixel-cell",
        isWinning ? "pixel-cell-winning winning-pulse" : "",
        // Minimum 44×44px touch target; square tiles
        "flex items-center justify-center",
        "min-w-[44px] min-h-[44px] w-full aspect-square",
        // Hover only when clickable
        !disabled && isEmpty && !isWinning
          ? "cursor-pointer hover:bg-[#B8905A]"
          : "",
        disabled || !isEmpty ? "cursor-default" : "",
        // Focus ring for keyboard nav
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD66B] focus-visible:ring-offset-1",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {value !== null && (
        <div className="symbol-enter motion-reduce:animate-none">
          <Image
            src={
              value === "X" ? "/assets/symbols/X.png" : "/assets/symbols/O.png"
            }
            alt={value === "X" ? "X" : "O"}
            width={48}
            height={48}
            className="object-contain w-full h-full"
          />
        </div>
      )}
    </div>
  );
}
