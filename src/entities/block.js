
/**
 * G1616: CERAMIC RHEOSTAT
 * Obstacle entity
 */

import { GAME_CONFIG } from "../config/gameConfig.js";

export default class Block {
    constructor(x, y, width = 30, height = 30) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;

        this.color = "#D89B45";
        this.speed = GAME_CONFIG.levels.obstacleSpeeds[1];
    }

    // Set obstacle speed according to selected level
    setLevel(level) {
        this.speed =
            GAME_CONFIG.levels.obstacleSpeeds[level] || 2;
    }

    update(canvasHeight) {
        this.y += this.speed;

        // Reset obstacle after it leaves the screen
        if (this.y > canvasHeight) {
            this.y = -this.height;
            this.x = Math.random() * (480 - this.width);
        }
    }

    draw(ctx) {
        ctx.fillStyle = this.color;

        ctx.fillRect(
            this.x,
            this.y,
            this.width,
            this.height
        );
    }
}
