import {
  CellValue,
  Player,
  GameState,
  WINNING_COMBINATIONS,
} from './gameTypes';

/**
 * Checks whether any player has completed a winning combination.
 * Returns the winner and the three cell indices, or null if no winner yet.
 */
export function checkWinner(
  board: CellValue[]
): { winner: Player; cells: number[] } | null {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    const cell = board[a];
    if (cell !== null && cell === board[b] && cell === board[c]) {
      return { winner: cell as Player, cells: [a, b, c] };
    }
  }
  return null;
}

/**
 * Returns true when all nine cells are filled and there is no winner.
 */
export function checkDraw(board: CellValue[]): boolean {
  return board.every((cell) => cell !== null) && checkWinner(board) === null;
}

/**
 * Pure function. Given the current state and a cell index, returns the next
 * state after the move. Returns the original state object (reference-equal)
 * when the move is invalid (game already over, or cell already occupied).
 */
export function makeMove(state: GameState, index: number): GameState {
  // Guard: game is not in progress
  if (state.gameStatus !== 'playing') {
    return state;
  }

  // Guard: cell is already occupied
  if (state.board[index] !== null) {
    return state;
  }

  // Apply the move
  const newBoard: CellValue[] = [...state.board];
  newBoard[index] = state.currentPlayer;

  // Check for win
  const winResult = checkWinner(newBoard);
  if (winResult) {
    return {
      ...state,
      board: newBoard,
      gameStatus: 'won',
      winningCells: winResult.cells,
      scores: {
        ...state.scores,
        [winResult.winner]: state.scores[winResult.winner] + 1,
      },
      // currentPlayer does not advance after a win
    };
  }

  // Check for draw
  if (checkDraw(newBoard)) {
    return {
      ...state,
      board: newBoard,
      gameStatus: 'draw',
      winningCells: null,
      scores: {
        ...state.scores,
        draws: state.scores.draws + 1,
      },
      // currentPlayer does not advance after a draw
    };
  }

  // Game still in progress — switch player
  const nextPlayer: Player = state.currentPlayer === 'X' ? 'O' : 'X';
  return {
    ...state,
    board: newBoard,
    currentPlayer: nextPlayer,
  };
}

/**
 * Returns the initial game state: empty board, LEAF (X) starts, all scores
 * and round counter at their starting values.
 */
export function getInitialState(): GameState {
  return {
    board: Array(9).fill(null) as CellValue[],
    currentPlayer: 'X',
    scores: { X: 0, O: 0, draws: 0 },
    round: 1,
    gameStatus: 'playing',
    winningCells: null,
  };
}

/**
 * Returns the state for a new round. Preserves scores. Increments the round
 * counter only when the previous round was completed (won or draw). Resets
 * the board, currentPlayer, and gameStatus.
 */
export function getNewGameState(state: GameState): GameState {
  const wasCompleted =
    state.gameStatus === 'won' || state.gameStatus === 'draw';
  return {
    ...state,
    board: Array(9).fill(null) as CellValue[],
    currentPlayer: 'X',
    gameStatus: 'playing',
    winningCells: null,
    round: wasCompleted ? state.round + 1 : state.round,
  };
}

/**
 * Returns a full reset to the initial state, identical to getInitialState().
 */
export function getResetState(): GameState {
  return getInitialState();
}
