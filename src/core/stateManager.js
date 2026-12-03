
/**
 * G1616: CERAMIC RHEOSTAT
 * Game state manager
 */

import { GAME_STATES } from "./gameState.js";

let currentState = GAME_STATES.MENU;

export function getCurrentState() {
  return currentState;
}

export function changeGameState(newState) {
  const validStates = Object.values(GAME_STATES);

  if (!validStates.includes(newState)) {
    console.error("Invalid game state:", newState);
    return;
  }

  currentState = newState;
  console.log("Game state changed to:", currentState);
}

export function resetGameState() {
  currentState = GAME_STATES.MENU;
}
