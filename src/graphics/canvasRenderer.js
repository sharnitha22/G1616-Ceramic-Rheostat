
/**
 * G1616: CERAMIC RHEOSTAT
 * Canvas rendering and gameplay system
 */

import { GAME_CONFIG } from "../config/gameConfig.js";
import Player from "../entities/player.js";
import Block from "../entities/block.js";
import { getMovementDirection } from "../systems/inputManager.js";

import {
    getGameData,
    getGameStatus,
    startGame,
    loseLife,
    addScore,
    decreaseTime
} from "../core/game.js";

import {
    playHitSound,
    playScoreSound,
    playGameOverSound,
    playLevelCompleteSound
} from "../systems/soundManager.js";

let canvas;
let context;
let animationId = null;
let gameOver = false;
let levelComplete = false;
let hitCooldown = 0;
let lastTimerUpdate = 0;
let actionButton = null;

const player = new Player(80, 190);

const blocks = [
    new Block(250, 40),
    new Block(320, -100),
    new Block(390, -220)
];

export function setLevelDifficulty(level) {
    blocks.forEach(block => block.setLevel(level));
}

function createActionButton() {
    if (actionButton) return;

    actionButton = document.createElement("button");
    actionButton.textContent = "RESTART";
    actionButton.style.display = "none";
    actionButton.style.padding = "12px 25px";
    actionButton.style.background = "#238636";
    actionButton.style.color = "white";
    actionButton.style.border = "none";
    actionButton.style.borderRadius = "6px";
    actionButton.style.fontSize = "16px";
    actionButton.style.fontWeight = "bold";
    actionButton.style.cursor = "pointer";

    const controls = document.querySelector(".game-controls");

    if (controls) {
        controls.appendChild(actionButton);
    } else {
        document.body.appendChild(actionButton);
    }

    actionButton.addEventListener("click", handleActionButton);
}

function handleActionButton() {
    const currentLevel = getGameData().currentLevel;

    let nextLevel = currentLevel;

    if (levelComplete && currentLevel === 1) {
        nextLevel = 2;
    } else if (levelComplete && currentLevel === 2) {
        nextLevel = 1;
    }

    startGame(nextLevel);
    resetGameplay(nextLevel);
    startGameLoop();
}

function resetGameplay(level) {
    gameOver = false;
    levelComplete = false;
    hitCooldown = 0;
    lastTimerUpdate = performance.now();

    player.x = 80;
    player.y = 190;

    blocks.forEach((block, index) => {
        block.x = 180 + index * 90;
        block.y = -80 - index * 100;
        block.setLevel(level);
    });

    if (actionButton) {
        actionButton.style.display = "none";
    }

    const pauseButton = document.getElementById("pause-button");

    if (pauseButton) {
        pauseButton.hidden = false;
        pauseButton.textContent = "PAUSE";
    }
}

function showActionButton(text) {
    if (!actionButton) return;

    actionButton.textContent = text;
    actionButton.style.display = "inline-block";

    const pauseButton = document.getElementById("pause-button");

    if (pauseButton) {
        pauseButton.hidden = true;
    }
}

export function initializeCanvas(canvasElement) {
    canvas = canvasElement;

    if (!canvas) {
        throw new Error("Game canvas was not found.");
    }

    context = canvas.getContext("2d");

    canvas.width = GAME_CONFIG.canvas.width;
    canvas.height = GAME_CONFIG.canvas.height;

    context.imageSmoothingEnabled = false;

    createActionButton();
    renderCanvas("READY");
}

function drawGameOverScreen(message) {
    const data = getGameData();

    // Dark overlay
    context.fillStyle = "rgba(5, 8, 14, 0.92)";
    context.fillRect(0, 0, canvas.width, canvas.height);

    // Main panel
    const panelX = 65;
    const panelY = 28;
    const panelWidth = 350;
    const panelHeight = 215;

    context.fillStyle = "#1c2735";
    context.fillRect(panelX, panelY, panelWidth, panelHeight);

    context.strokeStyle = "#f0a84b";
    context.lineWidth = 3;
    context.strokeRect(panelX, panelY, panelWidth, panelHeight);

    // Game over heading
    context.textAlign = "center";
    context.fillStyle = "#ff6464";
    context.font = "bold 26px Courier New";
    context.fillText("GAME OVER!", canvas.width / 2, 65);

    context.fillStyle = "#b7c5d6";
    context.font = "11px Courier New";
    context.fillText(message, canvas.width / 2, 85);

    // Final statistics
    context.fillStyle = "#ffffff";
    context.font = "bold 14px Courier New";

    context.fillText(
        "FINAL SCORE: " + data.score,
        canvas.width / 2,
        120
    );

    context.fillText(
        "LEVEL REACHED: " + data.currentLevel,
        canvas.width / 2,
        145
    );

    context.fillText(
        "REMAINING LIVES: " + data.lives,
        canvas.width / 2,
        170
    );

    context.fillStyle = "#f0a84b";
    context.font = "bold 12px Courier New";
    context.fillText(
        "BETTER LUCK NEXT TIME!",
        canvas.width / 2,
        210
    );
}

export function renderCanvas(message = "READY") {
    if (!context) return;

    const width = canvas.width;
    const height = canvas.height;

    context.fillStyle = GAME_CONFIG.display.backgroundColor;
    context.fillRect(0, 0, width, height);

    // Grid
    context.strokeStyle = GAME_CONFIG.display.gridColor;

    for (let x = 0; x <= width; x += 24) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.stroke();
    }

    for (let y = 0; y <= height; y += 24) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
    }

    // Border
    context.strokeStyle = GAME_CONFIG.display.borderColor;
    context.strokeRect(8, 8, width - 16, height - 16);

    // Player and obstacles
    player.draw(context);
    blocks.forEach(block => block.draw(context));

    const data = getGameData();

    // Game title
    context.textAlign = "center";
    context.fillStyle = "#f0a84b";
    context.font = "bold 14px Courier New";
    context.fillText(GAME_CONFIG.title, width / 2, 35);

    // Game information
    context.textAlign = "left";
    context.fillStyle = "#ffffff";
    context.font = "12px Courier New";

    context.fillText("LEVEL: " + data.currentLevel, 20, 55);
    context.fillText("LIVES: " + data.lives, 20, 70);
    context.fillText("SCORE: " + data.score, 20, 85);
    context.fillText("TIME: " + data.timeRemaining + "s", 20, 100);

    const targetScore =
        GAME_CONFIG.levels.targetScores[data.currentLevel];

    context.fillText("TARGET: " + targetScore, 20, 115);

    if (gameOver) {
        drawGameOverScreen(message);
        return;
    }

    // Normal game message
    context.textAlign = "center";
    context.fillStyle = "#56d364";
    context.font = "bold 14px Courier New";
    context.fillText(message, width / 2, height - 12);
}

function checkCollision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function checkLevelCompletion() {
    const data = getGameData();

    const targetScore =
        GAME_CONFIG.levels.targetScores[data.currentLevel];

    if (data.score >= targetScore) {
        levelComplete = true;
        animationId = null;

        playLevelCompleteSound();

        if (data.currentLevel === 1) {
            renderCanvas("LEVEL 1 COMPLETED!");
            showActionButton("NEXT LEVEL");
        } else {
            renderCanvas("GAME COMPLETED!");
            showActionButton("PLAY AGAIN");
        }

        return true;
    }

    return false;
}

function finishGame(message) {
    if (gameOver) return;

    gameOver = true;
    animationId = null;

    playGameOverSound();

    renderCanvas(message);
    showActionButton("RESTART");
}

function gameLoop(timestamp) {
    if (getGameStatus() === "paused") {
        animationId = null;
        renderCanvas("GAME PAUSED");
        return;
    }

    if (gameOver || levelComplete) {
        animationId = null;
        return;
    }

    // Timer
    while (timestamp - lastTimerUpdate >= 1000) {
        const remainingTime = decreaseTime();
        lastTimerUpdate += 1000;

        if (remainingTime <= 0) {
            finishGame("TIME UP!");
            return;
        }
    }

    // Player movement
    const direction = getMovementDirection();
    player.move(direction, canvas.width);

    // Obstacles and score
    blocks.forEach(block => {
        const previousY = block.y;

        block.update(canvas.height);

        if (block.y < previousY) {
            addScore(10);
            playScoreSound();
        }
    });

    // Collision cooldown
    if (hitCooldown > 0) {
        hitCooldown--;
    }

    // Collision detection
    if (hitCooldown === 0) {
        const hitBlock = blocks.find(block =>
            checkCollision(player, block)
        );

        if (hitBlock) {
            const lives = loseLife();

            playHitSound();

            hitBlock.y = -hitBlock.height;
            hitCooldown = 60;

            if (lives <= 0) {
                finishGame("ALL LIVES LOST!");
                return;
            }
        }
    }

    // Check level completion
    if (checkLevelCompletion()) {
        return;
    }

    renderCanvas("AVOID THE ORANGE OBSTACLES!");

    animationId = requestAnimationFrame(gameLoop);
}

export function startGameLoop() {
    if (animationId !== null) return;
    if (gameOver || levelComplete) return;

    lastTimerUpdate = performance.now();

    if (actionButton) {
        actionButton.style.display = "none";
    }

    gameLoop(lastTimerUpdate);
}

export function stopGameLoop() {
    if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
}
