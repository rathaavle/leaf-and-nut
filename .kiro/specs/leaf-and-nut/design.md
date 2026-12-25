# Design Document

## Overview

LEAF & NUT is a single-page Next.js application built with the App Router. All game state lives in a single client component (`GamePage`) using React `useState`. Game logic is fully separated into a utility module (`gameLogic.ts`) and types are defined in `gameTypes.ts`. There is no backend, no database, and no external API — the game is entirely client-side.

The visual theme is 16-bit pixel-art woodland. CSS custom properties carry the design tokens. Tailwind utility classes are used for layout, spacing, and responsive breakpoints. Pixel-art visual effects (borders, glows, shadows) are expressed in Tailwind with custom config extensions where needed.

**Key design decisions:**

| Decision | Choice | Rationale |
|---|---|---|
| State management | Local `useState` | No cross-session persistence needed; keeps the codebase minimal |
| Styling | Tailwind + CSS custom properties | Rapid layout with design-token control for the pixel theme |
| Fonts | Google Fonts via `next/font` | `Press Start 2P` for display; `VT323` for secondary; both pixel-style |
| Pixel art symbols | Inline SVG components | No external image dependency; easily replaced with sprite images later |
| Asset directory | `public/assets/` | Stable path for future character sprites |
| Routing | Single page `/` | Assessment scope does not require multiple routes |

---

## Architecture

```mermaid
flowchart TD
  A[app/page.tsx\nGamePage - client component] --> B[GameHeader]
  A --> C[RoundInfo]
  A --> D[PlayerCard - LEAF]
  A --> E[GameBoard]
  A --> F[PlayerCard - NUT]
  A --> G[GameStatus]
  A --> H[GameControls]
  E --> I[GameCell x9]
  A --> J[lib/gameLogic.ts]
  A --> K[lib/gameTypes.ts]
  J --> K
```

All components receive props from `GamePage`. No component holds its own game state. This makes testing and future refactoring straightforward.

---

## Components and Interfaces

### `app/page.tsx` — `GamePage`

The root client component. Owns all game state and passes handlers down as props.

**State:**

```ts
board: CellValue[]          // 9-element array, index 0–8
currentPlayer: Player
scores: ScoreState
round: number
gameStatus: GameStatus
winningCells: number[] | null
```

**Handlers:**

- `handleCellClick(index: number)` — delegates to `gameLogic`, updates state
- `handleNewGame()` — clears board, resets turn, optionally increments round
- `handleResetScore()` — full reset to initial state

---

### `components/GameHeader.tsx`

Displays the wooden sign title block.

**Props:** none

**Renders:** `LEAF & NUT` title, `WOODLAND TIC-TAC-TOE` subtitle, decorative SVG leaf/acorn/mushroom accents.

---

### `components/RoundInfo.tsx`

Wooden panel showing round number and score summary.

**Props:**
```ts
round: number
scores: ScoreState
```

---

### `components/PlayerCard.tsx`

Character panel for one player.

**Props:**
```ts
player: Player
score: number
isActive: boolean
isWinner: boolean
```

Conditionally applies active glow border and winner animation.

---

### `components/GameBoard.tsx`

3×3 grid container.

**Props:**
```ts
board: CellValue[]
winningCells: number[] | null
onCellClick: (index: number) => void
disabled: boolean
```

Renders nine `GameCell` components. Passes `isWinning` flag for highlighted cells.

---

### `components/GameCell.tsx`

A single board tile.

**Props:**
```ts
value: CellValue
isWinning: boolean
onClick: () => void
disabled: boolean
index: number
```

Renders an inline SVG leaf (X) or acorn (O), or empty. Applies win highlight styling. Accessible: `role="button"`, `aria-label`, keyboard `onKeyDown`.

---

### `components/GameStatus.tsx`

Contextual status banner.

**Props:**
```ts
status: GameStatus
currentPlayer: Player
```

Displays the correct message string from a lookup map.

---

### `components/GameControls.tsx`

Two action buttons.

**Props:**
```ts
onNewGame: () => void
onResetScore: () => void
```

---

## Data Models

### `lib/gameTypes.ts`

```ts
export type CellValue = 'X' | 'O' | null;

export type Player = 'X' | 'O';

export type GameStatus =
  | 'playing'
  | 'won'
  | 'draw';

export interface ScoreState {
  X: number;   // LEAF wins
  O: number;   // NUT wins
  draws: number;
}

export interface GameState {
  board: CellValue[];
  currentPlayer: Player;
  scores: ScoreState;
  round: number;
  gameStatus: GameStatus;
  winningCells: number[] | null;
}

export const WINNING_COMBINATIONS: [number, number, number][] = [
  [0, 1, 2], // top row
  [3, 4, 5], // mid row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left col
  [1, 4, 7], // mid col
  [2, 5, 8], // right col
  [0, 4, 8], // diagonal
  [2, 4, 6], // anti-diagonal
];
```

---

### `lib/gameLogic.ts`

```ts
checkWinner(board: CellValue[]): { winner: Player; cells: number[] } | null
checkDraw(board: CellValue[]): boolean
makeMove(state: GameState, index: number): GameState
getInitialState(): GameState
getNewGameState(state: GameState): GameState
getResetState(): GameState
```

`makeMove` is a pure function: given current state and a cell index, it returns a new state object. It performs guard checks (occupied cell, game over) and returns the original state unchanged on invalid input.

---

## Application Layout

### Desktop (≥ 1024px)

```
┌─────────────────────────────────────────────────┐
│                  GameHeader                      │
├─────────────────────────────────────────────────┤
│                  RoundInfo                       │
├──────────────┬──────────────────┬───────────────┤
│  PlayerCard  │   GameBoard      │  PlayerCard   │
│    LEAF      │   (3×3 grid)     │    NUT        │
│   (left)     │                  │   (right)     │
├─────────────────────────────────────────────────┤
│                  GameStatus                      │
├─────────────────────────────────────────────────┤
│                  GameControls                    │
└─────────────────────────────────────────────────┘
```

### Mobile (< 768px)

```
┌──────────────────────┐
│      GameHeader      │
├──────────────────────┤
│      RoundInfo       │
├──────┬───────────────┤
│ LEAF │      NUT      │  ← compact horizontal cards
├──────┴───────────────┤
│      GameBoard       │
├──────────────────────┤
│      GameStatus      │
├──────────────────────┤
│      GameControls    │
└──────────────────────┘
```

---

## Design System

### Color Tokens (tailwind.config.ts extensions)

```ts
colors: {
  'deep-forest':   '#183B35',
  'night-sky':     '#193B50',
  'forest-green':  '#77A942',
  'leaf-green':    '#A5D65B',
  'acorn-brown':   '#A96E3B',
  'warm-wood':     '#81502F',
  'cream':         '#FFF0CE',
  'golden-light':  '#FFD66B',
}
```

### Typography

- **Display / Title:** `Press Start 2P` (Google Fonts) — pixel blocky, all caps
- **Secondary / UI:** `VT323` (Google Fonts) — readable pixel mono

### Wooden Panel Pattern

Applied as a reusable Tailwind class combination:
- Background: `bg-warm-wood`
- Border: 4px solid pixel-art style using `border-4 border-[#5A3520]`
- Inner highlight: `shadow-[inset_0_2px_0_#C4824A]`
- Text: `text-cream`

### Pixel Board Cell

- Background: `bg-[#A0784A]`
- Border: `border-4 border-[#5A3520]`
- Hover: `hover:bg-[#B8905A]`
- Win highlight: `bg-golden-light border-golden-light`
- Transition: `transition-colors duration-150`

---

## SVG Symbol Design

### Leaf SVG (Player X / LEAF)

A simple pixel-art style leaf shape rendered in `#A5D65B` on a `#77A942` stem. Sized at `48×48` viewBox. Easily swapped for a `<Image>` sprite.

### Acorn SVG (Player O / NUT)

A simple pixel-art style acorn shape: rounded brown body `#A96E3B` with a darker cap `#81502F`. Sized at `48×48` viewBox. Easily swapped for a `<Image>` sprite.

---

## Error Handling

| Scenario | Behavior |
|---|---|
| Click occupied cell | `makeMove` returns original state; no visual change |
| Click cell after game over | `makeMove` returns original state; no visual change |
| Hydration mismatch | `"use client"` on `GamePage` prevents SSR mismatch |
| Missing asset image | `next/image` `onError` can fall back to SVG placeholder |

---

## Animations and Interactions

| Element | Animation | Reduced-Motion |
|---|---|---|
| Active player card | Pulsing border glow (`animate-pulse`) | Disabled |
| Winning cells | Background flash then hold golden (`animate-bounce` once) | Instant color change |
| Cell placement | Scale-in (`scale-0 → scale-100`, 150ms) | Instant |
| Status message | Fade-in (`opacity-0 → opacity-100`, 200ms) | Instant |
| Button hover | Brightness up + translate-y `-1px` | No translate |

All animations use `@media (prefers-reduced-motion: reduce)` via Tailwind's `motion-reduce:` variant.

---

## File Structure

```
leaf-and-nut/
├── public/
│   └── assets/
│       ├── characters/        ← future: leaf-sprite.png, nut-sprite.png
│       └── environment/       ← future: bg-trees.png, lantern.png
├── src/
│   ├── app/
│   │   ├── layout.tsx         ← font loading, global metadata
│   │   ├── page.tsx           ← GamePage (client component)
│   │   └── globals.css        ← Tailwind base + custom pixel utilities
│   ├── components/
│   │   ├── GameHeader.tsx
│   │   ├── RoundInfo.tsx
│   │   ├── PlayerCard.tsx
│   │   ├── GameBoard.tsx
│   │   ├── GameCell.tsx
│   │   ├── GameStatus.tsx
│   │   └── GameControls.tsx
│   └── lib/
│       ├── gameTypes.ts
│       └── gameLogic.ts
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

---

## Testing Strategy

Since this is a frontend-only application without a test runner configured by default:

- **Game logic** (`gameLogic.ts`): Pure functions are independently testable with Jest + ts-jest. Each of the eight winning combinations, the draw condition, and all guard clauses (occupied cell, game-over state) can be tested as unit tests.
- **Component behavior**: React Testing Library can test cell clicks, turn switching, win/draw message rendering, and button actions.
- **Manual QA checklist** (see tasks.md): All eight wins, draw, invalid move, New Game, Reset Score, keyboard navigation, responsive layout on 3 breakpoints.

Property-based testing is not required here: the winning logic is a finite enumeration (8 combinations × 2 players = 16 cases) that is fully covered by example tests.

---

## Correctness Properties

### Property 1: Pure Move Function Never Corrupts State

For any valid game state and any cell index (0–8), calling `makeMove` either returns a state with exactly one additional filled cell (if the move was valid) or returns the original state object reference unchanged (if the move was invalid).

**Validates: Requirements 2.3, 2.6**

### Property 2: Win Detection Covers All Eight Combinations

For each of the eight `WINNING_COMBINATIONS`, filling those three cells with the same player value and calling `checkWinner` returns that player as the winner and those exact cell indices.

**Validates: Requirements 3.1, 3.2, 3.3**

### Property 3: Score Preservation on New Game

Calling `getNewGameState` with any state produces a new state where `scores.X`, `scores.O`, and `scores.draws` are identical to the input state.

**Validates: Requirements 6.3**

### Property 4: Full Reset Returns Initial State

Calling `getResetState` always returns a state equivalent to `getInitialState` regardless of the input state.

**Validates: Requirements 7.1, 7.2, 7.3, 7.4**
