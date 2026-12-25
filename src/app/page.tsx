"use client";

import { useState } from "react";
import type { GameState } from "../lib/gameTypes";
import {
  getInitialState,
  makeMove,
  getNewGameState,
  getResetState,
} from "../lib/gameLogic";
import { GameHeader } from "../components/GameHeader";
import { RoundInfo } from "../components/RoundInfo";
import { PlayerCard } from "../components/PlayerCard";
import { GameBoard } from "../components/GameBoard";
import { GameStatus } from "../components/GameStatus";
import { GameControls } from "../components/GameControls";

export default function Home() {
  const [state, setState] = useState<GameState>(getInitialState);

  // 6.2 — place a piece; makeMove is a pure function that guards invalid moves
  function handleCellClick(index: number) {
    setState((prev) => makeMove(prev, index));
  }

  // 6.3 — start the next round; round increments only when previous was completed
  function handleNewGame() {
    setState((prev) => getNewGameState(prev));
  }

  // 6.4 — full reset back to initial values
  function handleResetScore() {
    setState(getResetState());
  }

  const boardDisabled = state.gameStatus !== "playing";
  const leafIsWinner =
    state.gameStatus === "won" && state.currentPlayer === "X";
  const nutIsWinner = state.gameStatus === "won" && state.currentPlayer === "O";

  return (
    <div className="min-h-screen w-full overflow-x-hidden flex flex-col items-center px-4 py-6 gap-4">
      {/* Header */}
      <GameHeader />

      {/* Round + score strip */}
      <RoundInfo round={state.round} scores={state.scores} />

      {/* ── Desktop layout (≥ 1024px): three-column grid ────────────────── */}
      {/* ── Mobile layout  (< 1024px): compact card row + board below ───── */}

      {/* Mobile: compact player cards side-by-side (hidden on lg+) */}
      <div className="flex lg:hidden gap-3 w-full max-w-2xl">
        <div className="flex-1 min-w-0">
          <PlayerCard
            player="X"
            score={state.scores.X}
            isActive={
              state.gameStatus === "playing" && state.currentPlayer === "X"
            }
            isWinner={leafIsWinner}
            compact
          />
        </div>
        <div className="flex-1 min-w-0">
          <PlayerCard
            player="O"
            score={state.scores.O}
            isActive={
              state.gameStatus === "playing" && state.currentPlayer === "O"
            }
            isWinner={nutIsWinner}
            compact
          />
        </div>
      </div>

      {/* Mobile: board (hidden on lg+) */}
      <div className="lg:hidden w-full max-w-2xl">
        <GameBoard
          board={state.board}
          winningCells={state.winningCells}
          onCellClick={handleCellClick}
          disabled={boardDisabled}
        />
      </div>

      {/* Desktop: three-column grid (hidden below lg) */}
      <div className="hidden lg:grid w-full max-w-4xl grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] gap-4 items-center">
        {/* LEAF player — left */}
        <PlayerCard
          player="X"
          score={state.scores.X}
          isActive={
            state.gameStatus === "playing" && state.currentPlayer === "X"
          }
          isWinner={leafIsWinner}
        />

        {/* Game board — center */}
        <GameBoard
          board={state.board}
          winningCells={state.winningCells}
          onCellClick={handleCellClick}
          disabled={boardDisabled}
        />

        {/* NUT player — right */}
        <PlayerCard
          player="O"
          score={state.scores.O}
          isActive={
            state.gameStatus === "playing" && state.currentPlayer === "O"
          }
          isWinner={nutIsWinner}
        />
      </div>

      {/* Status message */}
      <GameStatus
        status={state.gameStatus}
        currentPlayer={state.currentPlayer}
      />

      {/* New Game / Reset Score controls */}
      <GameControls onNewGame={handleNewGame} onResetScore={handleResetScore} />
    </div>
  );
}
