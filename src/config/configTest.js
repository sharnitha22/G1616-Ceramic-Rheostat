import { GAME_CONFIG } from "./gameConfig.js";

console.log("GAME CONFIGURATION TEST");
console.log("Game:", GAME_CONFIG.title);
console.log("Canvas:", GAME_CONFIG.canvas.width, "x", GAME_CONFIG.canvas.height);
console.log("Total Levels:", GAME_CONFIG.levels.total);
console.log("Background:", GAME_CONFIG.display.backgroundColor);