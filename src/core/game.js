
/**
 * G1616: CERAMIC RHEOSTAT
 * Central game controller
 */

import { GAME_CONFIG } from "../config/gameConfig.js";
import { createInitialGameState } from "./gameState.js";
import {
  changeGameState,
  getCurrentState,
  resetGameState
} from "./stateManager.js";

let gameData = createInitialGameState();

export function getGameData() {
  return { ...gameData };
}

export function startGame(level = 1) {
  if (level < 1 || level > GAME_CONFIG.levels.total) {
    console.error("Invalid level:", level);
    return;
  }

  gameData.currentLevel = level;
  gameData.score = GAME_CONFIG.gameplay.startingScore;
  gameData.lives = GAME_CONFIG.gameplay.startingLives;
  gameData.timeRemaining = GAME_CONFIG.gameplay.timeLimit;

  changeGameState("playing");
}

export function pauseGame() {
  if (getCurrentState() === "playing") {
    changeGameState("paused");
  }
}

export function resumeGame() {
  if (getCurrentState() === "paused") {
    changeGameState("playing");
  }
}

export function returnToMenu() {
  resetGameState();
  gameData = createInitialGameState();
}

export function getGameStatus() {
  return getCurrentState();
}

export function loseLife() {
    if (gameData.lives > 0) {
        gameData.lives--;
    }

    if (gameData.lives === 0) {
        changeGameState("lost");
    }

    return gameData.lives;
}
export function addScore(points) {
    gameData.score += points;
}
export function decreaseTime() {
    if (gameData.timeRemaining > 0) {
        gameData.timeRemaining--;
    }

    if (gameData.timeRemaining === 0) {
        changeGameState("lost");
    }

    return gameData.timeRemaining;
}