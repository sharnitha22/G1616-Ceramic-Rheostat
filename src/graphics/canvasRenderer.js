
/**
 * G1616: CERAMIC RHEOSTAT
 * Canvas rendering system
 */

import { GAME_CONFIG } from "../config/gameConfig.js";

let canvas;
let context;

export function initializeCanvas(canvasElement) {
  canvas = canvasElement;

  if (!canvas) {
    throw new Error("Game canvas was not found.");
  }

  context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Canvas 2D context is unavailable.");
  }

  canvas.width = GAME_CONFIG.canvas.width;
  canvas.height = GAME_CONFIG.canvas.height;
  context.imageSmoothingEnabled = false;

  renderCanvas("CANVAS INITIALIZED");

  return context;
}

export function renderCanvas(message = "READY") {
  if (!context) return;

  const { width, height } = canvas;

  context.fillStyle = GAME_CONFIG.display.backgroundColor;
  context.fillRect(0, 0, width, height);

  // Calibration grid
  context.strokeStyle = GAME_CONFIG.display.gridColor;
  context.lineWidth = 1;

  for (let x = 0; x <= width; x += 24) {
    context.beginPath();
    context.moveTo(x + 0.5, 0);
    context.lineTo(x + 0.5, height);
    context.stroke();
  }

  for (let y = 0; y <= height; y += 24) {
    context.beginPath();
    context.moveTo(0, y + 0.5);
    context.lineTo(width, y + 0.5);
    context.stroke();
  }

  // Canvas border
  context.strokeStyle = GAME_CONFIG.display.borderColor;
  context.strokeRect(8.5, 8.5, width - 17, height - 17);

  context.textAlign = "center";
  context.fillStyle = "#f0a84b";
  context.font = "bold 14px Courier New";
  context.fillText(
    GAME_CONFIG.title,
    width / 2,
    height / 2 - 12
  );

  context.fillStyle = "#56d364";
  context.font = "12px Courier New";
  context.fillText(message, width / 2, height / 2 + 14);
}
