
/**
 * G1616: CERAMIC RHEOSTAT
 * Central game state definitions
 */

export const GAME_STATES = {
  MENU: "menu",
  PLAYING: "playing",
  PAUSED: "paused",
  WON: "won",
  LOST: "lost"
};

export function createInitialGameState() {
  return {
    currentState: GAME_STATES.MENU,
    currentLevel: 1,
    score: 0,
    lives: 3,
    timeRemaining: 120
  };
}