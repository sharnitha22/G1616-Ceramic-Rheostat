/**
 * G1616: CERAMIC RHEOSTAT — Entry Point (Phase 1 Shell)
 * Full game loop and state machine will be wired in Phases 4 and 19.
 */

const canvas = document.getElementById("game-canvas");
const titleScreen = document.getElementById("title-screen");
const startButton = document.getElementById("start-game-btn");

/**
 * Draw a clean Phase 1 placeholder frame on the canvas so we can confirm
 * HTML5 Canvas rendering works without errors.
 * @param {CanvasRenderingContext2D} ctx
 * @param {boolean} started
 */
function renderShellCanvas(ctx, started) {
  const { width, height } = ctx.canvas;

  // Keep pixel-art scaling crisp
  ctx.imageSmoothingEnabled = false;

  // Dark lab background
  ctx.fillStyle = "#161b22";
  ctx.fillRect(0, 0, width, height);

  // Subtle calibration grid
  ctx.strokeStyle = "#222a35";
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
    ctx.stroke();
  }

  // Border frame
  ctx.strokeStyle = "#394454";
  ctx.strokeRect(8.5, 8.5, width - 17, height - 17);

  // Status text inside canvas
  ctx.fillStyle = "#f0a84b";
  ctx.font = "bold 14px Courier New, monospace";
  ctx.textAlign = "center";
  ctx.fillText("G1616: CERAMIC RHEOSTAT", width / 2, height / 2 - 12);

  ctx.fillStyle = started ? "#56d364" : "#9fb0c4";
  ctx.font = "12px Courier New, monospace";
  ctx.fillText(
    started
      ? "SHELL READY - GAME LOOP & MECHANICS START IN NEXT PHASES"
      : "CANVAS INITIALIZED",
    width / 2,
    height / 2 + 14
  );
}

function initShell() {
  if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
    throw new Error("Game canvas element (#game-canvas) was not found.");
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not acquire 2D rendering context.");
  }

  renderShellCanvas(ctx, false);

  if (startButton && titleScreen) {
    startButton.addEventListener("click", () => {
      titleScreen.classList.add("is-hidden");
      renderShellCanvas(ctx, true);
    });
  }
}

initShell();
