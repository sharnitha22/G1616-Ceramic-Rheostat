
/**
 * G1616: CERAMIC RHEOSTAT
 * Application entry point
 */

import { initializeCanvas, renderCanvas } from "./graphics/canvasRenderer.js";
import { startGame, getGameData } from "./core/game.js";

const canvas = document.getElementById("game-canvas");
const titleScreen = document.getElementById("title-screen");

const levelOneButton = document.getElementById("start-level-1");
const levelTwoButton = document.getElementById("start-level-2");

function beginLevel(level) {
  startGame(level);

  const gameData = getGameData();

  titleScreen.classList.add("is-hidden");

  renderCanvas(
    `LEVEL ${gameData.currentLevel} READY - GAMEPLAY COMING SOON`
  );
}

function initializeGame() {
  initializeCanvas(canvas);

  levelOneButton.addEventListener("click", () => {
    beginLevel(1);
  });

  levelTwoButton.addEventListener("click", () => {
    beginLevel(2);
  });
}

initializeGame();
