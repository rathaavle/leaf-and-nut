# LEAF & NUT — Woodland Tic-Tac-Toe

A polished, fully responsive Tic-Tac-Toe game built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Two woodland characters — LEAF (X) and NUT (O) — compete on a 3×3 board set in a cozy pixel-art nighttime forest.

Built as a technical assessment submission for a Junior React and Next.js Developer position, deployed on Vercel.

---

## Screenshots

|             In play             |               LEAF wins                |               NUT wins               |
| :-----------------------------: | :------------------------------------: | :----------------------------------: |
| ![Game board](public/board.png) | ![LEAF wins](public/board_winleaf.png) | ![NUT wins](public/board_winnut.png) |

---

## Features

- **Complete game logic** — win detection across all 8 combinations, draw detection, and full state isolation in pure functions
- **Multi-round session** — persistent scoreboard and round counter that survive across rounds until an explicit reset
- **Pixel-art woodland theme** — custom color palette, `Press Start 2P` / `VT323` fonts, wooden panel UI, and inline SVG accents
- **Fully responsive** — three-column desktop layout collapses to stacked mobile layout at the `lg` breakpoint
- **Accessible** — semantic HTML, ARIA roles and live regions, keyboard navigation, visible focus indicators, `prefers-reduced-motion` support

---

## Tech Stack

| Layer     | Choice                                                   |
| --------- | -------------------------------------------------------- |
| Framework | Next.js 16.5.3 (App Router, Turbopack)                   |
| UI        | React 19.3.1                                             |
| Language  | TypeScript 5                                             |
| Styling   | Tailwind CSS v4 (tokens in `globals.css` via `@theme`)   |
| Fonts     | Google Fonts via `next/font` — `Press Start 2P`, `VT323` |
| Icons     | Inline pixel-art SVGs                                    |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Font loading, metadata, root HTML shell
│   ├── page.tsx            # GamePage — single client component, owns all state
│   └── globals.css         # Tailwind v4 @theme tokens + pixel-art utility classes
├── components/
│   ├── GameHeader.tsx      # Wooden sign title + pixel SVG accents
│   ├── RoundInfo.tsx       # Round counter + score strip
│   ├── PlayerCard.tsx      # Per-player panel (desktop full / mobile compact)
│   ├── GameBoard.tsx       # 3×3 grid container
│   ├── GameCell.tsx        # Individual tile (SVG symbol, win highlight, a11y)
│   ├── GameStatus.tsx      # Live status banner ("LEAF'S TURN!", "NUT WINS!", etc.)
│   └── GameControls.tsx    # "NEW GAME" and "RESET SCORE" buttons
└── lib/
    ├── gameTypes.ts        # CellValue, Player, GameStatus, ScoreState, GameState
    └── gameLogic.ts        # Pure functions: makeMove, checkWinner, checkDraw, getInitialState, etc.
```

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm start       # serve the production build
```

---

## Game Rules

- LEAF (X) always goes first.
- Click or press **Enter / Space** on an empty cell to place your symbol.
- First to fill a row, column, or diagonal wins.
- **NEW GAME** clears the board, keeps scores, and increments the round counter (only if the previous round was completed).
- **RESET SCORE** returns everything to the initial state.

---

## Design Tokens

Defined in `src/app/globals.css` via Tailwind v4's `@theme` block:

| Token          | Hex       | Usage                                |
| -------------- | --------- | ------------------------------------ |
| `deep-forest`  | `#183B35` | Dark background variant              |
| `night-sky`    | `#193B50` | Page background                      |
| `forest-green` | `#77A942` | LEAF stem / secondary green          |
| `leaf-green`   | `#A5D65B` | LEAF primary, active glow            |
| `acorn-brown`  | `#A96E3B` | NUT primary, active glow             |
| `warm-wood`    | `#81502F` | Wooden panel background              |
| `cream`        | `#FFF0CE` | Primary text                         |
| `golden-light` | `#FFD66B` | Winning cell highlight, score labels |

---

## Accessibility

- All cells have `role="button"` with descriptive `aria-label` (e.g. "Cell 5, Leaf, winning").
- The status banner uses `role="status"` with `aria-live="polite"`.
- Buttons have explicit `aria-label` descriptions.
- Full keyboard navigation: Tab to focus, Enter/Space to activate.
- `prefers-reduced-motion` disables all CSS animations and transitions.

---

## Deployment

Deployed on [Vercel](https://vercel.com). Push to `main` to trigger a production build — no additional configuration required beyond the defaults.
