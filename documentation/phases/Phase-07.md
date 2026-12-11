# Phase 7: Game State Management

## Objective
To manage the different states of the G1616: Ceramic Rheostat game and control transitions between them.

## State Management
The project uses JavaScript modules inside the `src/core/` directory to manage game states.

### 1. gameState.js
This file defines the main game states:

- MENU
- PLAYING
- PAUSED
- WON
- LOST

It also provides the initial game state, including:
- Current level
- Score
- Lives
- Remaining time

### 2. stateManager.js
This module manages the current game state and supports changing from one state to another.

### 3. game.js
This file handles game operations such as:
- Starting a game.
- Pausing the game.
- Resuming the game.
- Returning to the menu.
- Updating the score.
- Managing lives.
- Decreasing the remaining time.

## Importance of State Management
State management helps the game respond correctly to different situations, such as starting, pausing, winning, and losing.

## Outcome
A structured game state system was implemented to manage gameplay conditions and transitions.

## Status
Completed.