# Requirements Document

## Introduction

**LEAF & NUT — Woodland Tic-Tac-Toe** is a polished, fully functional, responsive Tic-Tac-Toe web application built with Next.js, React, TypeScript, and Tailwind CSS. The game features two woodland characters — LEAF (Player 1, symbol X) and NUT (Player 2, symbol O) — competing in a classic 3×3 Tic-Tac-Toe game set in a magical nighttime forest. The visual atmosphere is cozy, whimsical, and pixel-art inspired. The application is intended as a technical assessment submission for a Junior React and Next.js Developer position, to be deployed on Vercel.

## Glossary

| Term | Definition |
|------|------------|
| **LEAF** | Player 1; uses the X symbol; themed in forest green |
| **NUT** | Player 2; uses the O symbol; themed in acorn brown |
| **Game Board** | The 3×3 grid of nine cells where gameplay occurs |
| **Cell** | A single tile on the Game Board |
| **Turn** | One player's opportunity to place their symbol on an empty cell |
| **Round** | One complete game from start to win or draw |
| **Win** | A state where one player occupies three cells in a horizontal, vertical, or diagonal line |
| **Draw** | A state where all nine cells are filled with no winning combination |
| **Winning Combination** | Any of the eight valid three-cell lines that result in a Win |
| **Scoreboard** | The persistent tally of LEAF wins, NUT wins, and Draws across all rounds |
| **Round Counter** | A counter tracking the number of completed rounds |
| **New Game** | An action that clears the board and starts a new round without resetting the Scoreboard |
| **Reset Score** | An action that clears the board, resets the Scoreboard, and resets the Round Counter |
| **Active Player** | The player whose Turn it currently is |
| **Game Status** | A contextual message reflecting the current game state |
| **Player Card** | A UI panel displaying a player's character, name, win count, and status |
| **Pixel Art** | A visual style using discrete pixels in a 16-bit aesthetic |
| **App Router** | Next.js App Router routing architecture |

---

## Requirements

### Requirement 1: Game Initialization

**User Story:** As a player, I want the game to start in a clean, ready state so that I can immediately begin playing.

#### Acceptance Criteria

1.1 WHEN the application loads, THE system SHALL display an empty 3×3 Game Board with all nine Cells unoccupied.

1.2 WHEN the application loads, THE system SHALL set LEAF as the initial Active Player.

1.3 WHEN the application loads, THE system SHALL display a Game Status message of "LEAF'S TURN!".

1.4 WHEN the application loads, THE system SHALL display a Scoreboard with LEAF wins, NUT wins, and Draws all set to zero.

1.5 WHEN the application loads, THE system SHALL display the Round Counter set to Round 1.

---

### Requirement 2: Player Turns

**User Story:** As a player, I want to place my symbol on an empty cell and have the turn pass to my opponent automatically so that the game progresses correctly.

#### Acceptance Criteria

2.1 WHEN the Active Player clicks an empty Cell, THE system SHALL place the Active Player's symbol in that Cell.

2.2 WHEN the Active Player clicks an empty Cell, THE system SHALL switch the Active Player to the other player.

2.3 WHEN a player clicks an occupied Cell, THE system SHALL ignore the click and make no change to the game state.

2.4 WHEN it is LEAF's Turn, THE system SHALL display the Game Status message "LEAF'S TURN!".

2.5 WHEN it is NUT's Turn, THE system SHALL display the Game Status message "NUT'S TURN!".

2.6 WHILE the game is in a completed state (Win or Draw), THE system SHALL ignore any Cell clicks and prevent further moves.

---

### Requirement 3: Win Detection

**User Story:** As a player, I want the game to recognize when I have won so that the round ends correctly and my score is recorded.

#### Acceptance Criteria

3.1 WHEN a player completes a horizontal Winning Combination, THE system SHALL declare that player the winner.

3.2 WHEN a player completes a vertical Winning Combination, THE system SHALL declare that player the winner.

3.3 WHEN a player completes a diagonal Winning Combination, THE system SHALL declare that player the winner.

3.4 WHEN LEAF wins, THE system SHALL display the Game Status message "LEAF WINS!".

3.5 WHEN NUT wins, THE system SHALL display the Game Status message "NUT WINS!".

3.6 WHEN a player wins, THE system SHALL highlight the three Cells forming the Winning Combination on the Game Board.

3.7 WHEN a player wins, THE system SHALL increment that player's win count in the Scoreboard by one.

---

### Requirement 4: Draw Detection

**User Story:** As a player, I want the game to recognize a draw so that the round ends correctly without declaring a winner.

#### Acceptance Criteria

4.1 WHEN all nine Cells are occupied and no Winning Combination exists, THE system SHALL declare a Draw.

4.2 WHEN a Draw is declared, THE system SHALL display the Game Status message "IT'S A DRAW!".

4.3 WHEN a Draw is declared, THE system SHALL increment the Draw count in the Scoreboard by one.

---

### Requirement 5: Scoreboard and Round Tracking

**User Story:** As a player, I want to see accumulated scores and round number across multiple rounds so that I can track overall performance.

#### Acceptance Criteria

5.1 THE system SHALL display the LEAF win count, NUT win count, and Draw count on a persistent Scoreboard panel.

5.2 THE system SHALL display the current Round number on the Scoreboard panel.

5.3 WHEN a round ends (Win or Draw), THE system SHALL increment the Round Counter by one upon starting a New Game.

---

### Requirement 6: New Game Action

**User Story:** As a player, I want to start a new round without losing my scores so that I can play multiple rounds in a session.

#### Acceptance Criteria

6.1 WHEN a player activates the New Game button, THE system SHALL clear all nine Cells on the Game Board.

6.2 WHEN a player activates the New Game button, THE system SHALL set LEAF as the Active Player for the new round.

6.3 WHEN a player activates the New Game button, THE system SHALL preserve all existing Scoreboard values (LEAF wins, NUT wins, Draws).

6.4 WHEN a player activates the New Game button after a completed round, THE system SHALL increment the Round Counter by one.

6.5 WHEN a player activates the New Game button during an in-progress round, THE system SHALL NOT increment the Round Counter.

---

### Requirement 7: Reset Score Action

**User Story:** As a player, I want to fully reset the game to its initial state so that I can start a fresh session.

#### Acceptance Criteria

7.1 WHEN a player activates the Reset Score button, THE system SHALL clear all nine Cells on the Game Board.

7.2 WHEN a player activates the Reset Score button, THE system SHALL reset the LEAF win count, NUT win count, and Draw count all to zero.

7.3 WHEN a player activates the Reset Score button, THE system SHALL reset the Round Counter to Round 1.

7.4 WHEN a player activates the Reset Score button, THE system SHALL set LEAF as the Active Player.

---

### Requirement 8: Game Header

**User Story:** As a user, I want a visually distinctive game header so that the brand and theme are immediately communicated.

#### Acceptance Criteria

8.1 THE system SHALL display the game title "LEAF & NUT" in a pixel-style display font within a wooden sign visual element.

8.2 THE system SHALL display the subtitle "WOODLAND TIC-TAC-TOE" beneath the main title.

8.3 THE system SHALL decorate the header with woodland motif elements (leaves, acorns, mushrooms) consistent with the pixel-art theme.

---

### Requirement 9: Player Cards

**User Story:** As a player, I want to see character panels for both players so that I can clearly identify who is who and whose turn it is.

#### Acceptance Criteria

9.1 THE system SHALL display a Player Card for LEAF on the left side of the Game Board on desktop layout.

9.2 THE system SHALL display a Player Card for NUT on the right side of the Game Board on desktop layout.

9.3 EACH Player Card SHALL display the player's name, win count, character artwork placeholder, and current status.

9.4 WHEN a player is the Active Player, THE system SHALL visually highlight that player's Player Card to distinguish it from the inactive card.

9.5 WHEN a player wins a round, THE system SHALL reflect a "winner" visual state on that player's Player Card.

---

### Requirement 10: Visual Design and Pixel Art Theme

**User Story:** As a user, I want the application to look like a cozy woodland pixel-art game so that the experience feels immersive and consistent.

#### Acceptance Criteria

10.1 THE system SHALL apply a dark blue-green nighttime sky background to the application.

10.2 THE system SHALL render the Game Board as nine wooden tiles with pixel-art borders.

10.3 THE system SHALL represent LEAF's symbol using a leaf-themed visual element in forest green.

10.4 THE system SHALL represent NUT's symbol using an acorn-themed visual element in acorn brown.

10.5 THE system SHALL apply wooden panel styling to Scoreboard, Player Cards, and Game Controls.

10.6 THE system SHALL use the defined color palette: Deep forest #183B35, Night sky #193B50, Forest green #77A942, Leaf green #A5D65B, Acorn brown #A96E3B, Warm wood #81502F, Cream #FFF0CE, Golden light #FFD66B.

10.7 THE system SHALL use a pixel-style display font for the game title and headings.

10.8 THE system SHALL structure public/assets directories to support future addition of original character sprites and environmental artwork without restructuring the project.

---

### Requirement 11: Responsive Design

**User Story:** As a player on any device, I want the game to be fully usable so that I can play on desktop, tablet, or mobile.

#### Acceptance Criteria

11.1 WHILE the viewport is desktop or laptop width, THE system SHALL position Player Cards to the left and right of the Game Board.

11.2 WHILE the viewport is tablet or mobile width, THE system SHALL stack layout elements vertically and center the Game Board.

11.3 THE system SHALL ensure all Game Controls are accessible and tappable on mobile without horizontal scrolling.

11.4 THE system SHALL maintain comfortable minimum touch target sizes (at least 44×44px) for all interactive elements on mobile.

---

### Requirement 12: Accessibility

**User Story:** As a player using assistive technology or keyboard navigation, I want to fully interact with the game so that it is inclusive.

#### Acceptance Criteria

12.1 THE system SHALL use semantic HTML elements throughout the application.

12.2 THE system SHALL provide accessible labels for all interactive elements (cells, buttons).

12.3 THE system SHALL support full keyboard navigation so that the game can be played without a mouse.

12.4 THE system SHALL display visible focus indicators on all focusable elements.

12.5 THE system SHALL ensure sufficient color contrast between text and background elements per WCAG AA guidelines.

12.6 WHERE the user has enabled reduced-motion preferences, THE system SHALL disable or reduce non-essential animations and transitions.
