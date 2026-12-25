import type { CellValue } from "../lib/gameTypes";
import { GameCell } from "./GameCell";

interface GameBoardProps {
  board: CellValue[];
  winningCells: number[] | null;
  onCellClick: (index: number) => void;
  disabled: boolean;
}

export function GameBoard({
  board,
  winningCells,
  onCellClick,
  disabled,
}: GameBoardProps) {
  return (
    <div
      role="grid"
      aria-label="Tic-Tac-Toe game board"
      className="grid grid-cols-3 gap-2 w-full max-w-xs sm:max-w-sm mx-auto"
    >
      {board.map((value, index) => (
        <GameCell
          key={index}
          index={index}
          value={value}
          isWinning={winningCells?.includes(index) ?? false}
          onClick={() => onCellClick(index)}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
