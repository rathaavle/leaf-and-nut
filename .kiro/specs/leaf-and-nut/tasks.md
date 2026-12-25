# Implementation Plan

## Overview

Build the LEAF & NUT Woodland Tic-Tac-Toe application from scratch. Tasks are organized in dependency waves: project scaffolding → design system → logic → components → integration → QA → deployment prep.

## Tasks

- [ ] 1. Initialize the Next.js project
  - [ ] 1.1. Run `create-next-app` with TypeScript, Tailwind CSS, App Router, and `src/` directory layout
        _Requirements: 1.1_
  - [ ] 1.2. Install `lucide-react` and configure Google Fonts (`Press Start 2P`, `VT323`) in `app/layout.tsx` via `next/font/google`
        _Requirements: 10.7_
  - [ ] 1.3. Create the `public/assets/characters/` and `public/assets/environment/` directories with `.gitkeep` files
        _Requirements: 10.8_

- [ ] 2. Configure the design system
  - [ ] 2.1. Extend `tailwind.config.ts` with the full color palette (`deep-forest`, `night-sky`, `forest-green`, `leaf-green`, `acorn-brown`, `warm-wood`, `cream`, `golden-light`) and font family entries
        _Requirements: 10.6_
  - [ ] 2.2. Write `src/app/globals.css` with Tailwind directives, CSS custom properties, pixel-border utility classes, and `@media (prefers-reduced-motion)` overrides
        _Requirements: 10.1, 12.6_

- [ ] 3. Implement game types and logic
  - [ ] 3.1. Create `src/lib/gameTypes.ts` with `CellValue`, `Player`, `GameStatus`, `ScoreState`, `GameState`, and `WINNING_COMBINATIONS`
        _Requirements: 2.1, 3.1, 3.2, 3.3_
  - [ ] 3.2. Implement `checkWinner(board)` in `src/lib/gameLogic.ts` covering all eight winning combinations
        _Requirements: 3.1, 3.2, 3.3_
  - [ ] 3.3. Implement `checkDraw(board)` in `src/lib/gameLogic.ts`
        _Requirements: 4.1_
  - [ ] 3.4. Implement `makeMove(state, index)` as a pure function: guard occupied-cell and game-over cases; return new state on valid move
        _Requirements: 2.1, 2.2, 2.3, 2.6_
  - [ ] 3.5. Implement `getInitialState()`, `getNewGameState(state)`, and `getResetState()` helpers
        _Requirements: 1.1, 6.1–6.5, 7.1–7.4_

- [ ] 4. Build SVG symbol components
  - [ ] 4.1. Create the inline `LeafSVG` component (48×48, pixel-art leaf in `#A5D65B`/`#77A942`) for LEAF's X symbol
        _Requirements: 10.3_
  - [ ] 4.2. Create the inline `AcornSVG` component (48×48, pixel-art acorn in `#A96E3B`/`#81502F`) for NUT's O symbol
        _Requirements: 10.4_

- [ ] 5. Build UI components
  - [ ] 5.1. Create `src/components/GameHeader.tsx`: wooden sign panel with `LEAF & NUT` title, subtitle, and decorative SVG woodland accents (leaves, acorns, mushrooms)
        _Requirements: 8.1, 8.2, 8.3_
  - [ ] 5.2. Create `src/components/RoundInfo.tsx`: wooden panel displaying round number, LEAF wins, Draws, NUT wins
        _Requirements: 5.1, 5.2_
  - [ ] 5.3. Create `src/components/PlayerCard.tsx`: character panel with player name, win count, SVG character artwork placeholder, active/winner visual states
        _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_
  - [ ] 5.4. Create `src/components/GameCell.tsx`: individual board tile with `LeafSVG`/`AcornSVG`/empty rendering, win-highlight styling, `role="button"`, `aria-label`, keyboard handler
        _Requirements: 2.1, 2.3, 3.6, 10.2, 12.2, 12.3_
  - [ ] 5.5. Create `src/components/GameBoard.tsx`: 3×3 grid of `GameCell` components, passes `isWinning` and `disabled` props
        _Requirements: 10.2, 2.6_
  - [ ] 5.6. Create `src/components/GameStatus.tsx`: contextual message banner with lookup map for all five status strings
        _Requirements: 2.4, 2.5, 3.4, 3.5, 4.2_
  - [ ] 5.7. Create `src/components/GameControls.tsx`: "NEW GAME" and "RESET SCORE" wooden buttons with accessible labels
        _Requirements: 6.1, 7.1, 12.2_

- [ ] 6. Integrate components in GamePage
  - [ ] 6.1. Convert `src/app/page.tsx` to a `"use client"` component; initialize state with `getInitialState()`
        _Requirements: 1.1–1.5_
  - [ ] 6.2. Wire `handleCellClick` to `makeMove`, update state, detect win/draw
        _Requirements: 2.1, 2.2, 3.7, 4.3_
  - [ ] 6.3. Wire `handleNewGame` to `getNewGameState`; increment round counter only when previous round was completed
        _Requirements: 6.1–6.5_
  - [ ] 6.4. Wire `handleResetScore` to `getResetState`
        _Requirements: 7.1–7.4_
  - [ ] 6.5. Compose all components in the page with correct desktop layout (PlayerCard left, GameBoard center, PlayerCard right)
        _Requirements: 9.1, 9.2, 11.1_

- [ ] 7. Implement responsive layout
  - [ ] 7.1. Apply Tailwind responsive variants for desktop layout: three-column grid with player cards flanking the board
        _Requirements: 11.1_
  - [ ] 7.2. Apply Tailwind responsive variants for mobile layout: stacked single-column, compact player cards above board
        _Requirements: 11.2, 11.3, 11.4_
  - [ ] 7.3. Verify no horizontal overflow on 375px viewport; ensure all buttons meet 44×44px minimum touch target
        _Requirements: 11.3, 11.4_

- [ ] 8. Apply woodland visual theme
  - [ ] 8.1. Style the full-page background with the nighttime sky gradient and optional decorative pixel-art tree silhouettes via CSS or SVG
        _Requirements: 10.1_
  - [ ] 8.2. Apply wooden-panel styling (background, pixel border, inner highlight) to all panel components
        _Requirements: 10.5_
  - [ ] 8.3. Apply pixel-art tile styling to all nine GameCell tiles
        _Requirements: 10.2_
  - [ ] 8.4. Add cell placement scale-in animation and win-cell golden pulse, with `motion-reduce:` overrides
        _Requirements: 12.6_

- [ ] 9. Accessibility pass
  - [ ] 9.1. Audit all interactive elements for semantic HTML and ARIA labels
        _Requirements: 12.1, 12.2_
  - [ ] 9.2. Verify keyboard Tab order and Enter/Space activation on all cells and buttons
        _Requirements: 12.3_
  - [ ] 9.3. Add visible `:focus-visible` ring styles to cells and buttons
        _Requirements: 12.4_
  - [ ] 9.4. Check color contrast ratios for all text/background combinations; adjust if below WCAG AA 4.5:1
        _Requirements: 12.5_

- [ ] 10. Quality assurance
  - [ ] 10.1. Manually test all eight winning combinations (3 horizontal, 3 vertical, 2 diagonal) for both LEAF and NUT
        _Requirements: 3.1, 3.2, 3.3_
  - [ ] 10.2. Manually test draw detection by filling the board without a winner
        _Requirements: 4.1, 4.2, 4.3_
  - [ ] 10.3. Test player switching: confirm X→O→X alternation across multiple moves
        _Requirements: 2.1, 2.2_
  - [ ] 10.4. Test invalid move prevention: clicking occupied cells and clicking after game over
        _Requirements: 2.3, 2.6_
  - [ ] 10.5. Test New Game: confirm board clears, scores preserved, round increments correctly
        _Requirements: 6.1–6.5_
  - [ ] 10.6. Test Reset Score: confirm full state resets to initial values
        _Requirements: 7.1–7.4_
  - [ ] 10.7. Run `npx tsc --noEmit` and resolve all TypeScript errors
  - [ ] 10.8. Run `npm run build` and confirm a clean production build with no errors
  - [ ] 10.9. Check browser console for runtime errors during full gameplay session

- [ ] 11. Deployment preparation
  - [ ] 11.1. Verify `next.config.ts` has no local-only configuration that would break Vercel
  - [ ] 11.2. Confirm all environment variables (if any) are documented and not hard-coded
  - [ ] 11.3. Ensure `package.json` `scripts.build` and `scripts.start` match Vercel's expected defaults
  - [ ] 11.4. Write `README.md` with local run instructions, project structure overview, and Vercel deployment steps

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3"] },
    { "id": 1, "tasks": ["2.1", "2.2", "3.1"] },
    { "id": 2, "tasks": ["3.2", "3.3", "3.4", "3.5"] },
    { "id": 3, "tasks": ["4.1", "4.2"] },
    { "id": 4, "tasks": ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7"] },
    { "id": 5, "tasks": ["6.1", "6.2", "6.3", "6.4", "6.5"] },
    { "id": 6, "tasks": ["7.1", "7.2", "7.3", "8.1", "8.2", "8.3", "8.4"] },
    { "id": 7, "tasks": ["9.1", "9.2", "9.3", "9.4"] },
    {
      "id": 8,
      "tasks": [
        "10.1",
        "10.2",
        "10.3",
        "10.4",
        "10.5",
        "10.6",
        "10.7",
        "10.8",
        "10.9"
      ]
    },
    { "id": 9, "tasks": ["11.1", "11.2", "11.3", "11.4"] }
  ]
}
```

## Notes

- The Google Fonts (`Press Start 2P`, `VT323`) require an internet connection during development. For offline builds, download and self-host them under `public/fonts/`.
- Character sprite images can be dropped into `public/assets/characters/` and referenced via `next/image` in `PlayerCard.tsx` without changing any other component.
- The game is entirely client-side. Vercel's free tier handles it with no additional configuration beyond the default Next.js build settings.
- TypeScript strict mode is enabled by default in `create-next-app`. Do not disable it.
- All eight winning combinations are enumerated as a constant in `gameTypes.ts` so they can be reused by both `gameLogic.ts` and `GameCell.tsx` for win highlighting without duplication.
