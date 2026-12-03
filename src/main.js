
/**
 * G1616: CERAMIC RHEOSTAT
 * Main application file
 */

import {
    initializeCanvas,
    renderCanvas,
    startGameLoop,
    stopGameLoop,
    setLevelDifficulty
} from "./graphics/canvasRenderer.js";

import {
    startGame,
    getGameData,
    pauseGame,
    resumeGame,
    getGameStatus
} from "./core/game.js";

import { initializeInput } from "./systems/inputManager.js";
import { initializeSound } from "./systems/soundManager.js";

const canvas = document.getElementById("game-canvas");
const titleScreen = document.getElementById("title-screen");

const levelOneButton = document.getElementById("start-level-1");
const levelTwoButton = document.getElementById("start-level-2");
const pauseButton = document.getElementById("pause-button");

function beginLevel(level) {
    initializeSound();

    startGame(level);
    setLevelDifficulty(level);

    const gameData = getGameData();

    titleScreen.classList.add("is-hidden");

    pauseButton.hidden = false;
    pauseButton.textContent = "PAUSE";

    renderCanvas(`LEVEL ${gameData.currentLevel} STARTED`);
    startGameLoop();
}

function initializeGame() {
    initializeCanvas(canvas);
    initializeInput();

    levelOneButton.addEventListener("click", () => {
        beginLevel(1);
    });

    levelTwoButton.addEventListener("click", () => {
        beginLevel(2);
    });

    pauseButton.addEventListener("click", () => {
        if (getGameStatus() === "playing") {
            pauseGame();
            stopGameLoop();

            pauseButton.textContent = "RESUME";
            renderCanvas("GAME PAUSED");

        } else if (getGameStatus() === "paused") {
            resumeGame();

            pauseButton.textContent = "PAUSE";
            startGameLoop();
        }
    });
}

initializeGame();
