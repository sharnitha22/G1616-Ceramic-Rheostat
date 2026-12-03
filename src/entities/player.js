
export default class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 60;
        this.speed = 5;
    }

    move(direction, canvasWidth) {
        this.x += direction * this.speed;

        if (this.x < 0) {
            this.x = 0;
        }

        if (this.x + this.width > canvasWidth) {
            this.x = canvasWidth - this.width;
        }
    }

    draw(ctx) {
        // Robot antenna
        ctx.fillStyle = "#00D9FF";
        ctx.fillRect(this.x + 19, this.y, 3, 8);

        // Antenna light
        ctx.fillStyle = "#FFD700";
        ctx.fillRect(this.x + 17, this.y - 4, 7, 5);

        // Robot head
        ctx.fillStyle = "#00A6D6";
        ctx.fillRect(this.x + 5, this.y + 8, 30, 20);

        // Robot face
        ctx.fillStyle = "#102A43";
        ctx.fillRect(this.x + 9, this.y + 13, 22, 11);

        // Robot eyes
        ctx.fillStyle = "#00FFFF";
        ctx.fillRect(this.x + 12, this.y + 16, 5, 5);
        ctx.fillRect(this.x + 23, this.y + 16, 5, 5);

        // Robot body
        ctx.fillStyle = "#0088BB";
        ctx.fillRect(this.x + 7, this.y + 30, 26, 19);

        // Chest display
        ctx.fillStyle = "#56D364";
        ctx.fillRect(this.x + 15, this.y + 35, 10, 7);

        // Robot arms
        ctx.fillStyle = "#00D9FF";
        ctx.fillRect(this.x, this.y + 31, 7, 16);
        ctx.fillRect(this.x + 33, this.y + 31, 7, 16);

        // Robot legs
        ctx.fillStyle = "#64748B";
        ctx.fillRect(this.x + 9, this.y + 49, 8, 9);
        ctx.fillRect(this.x + 23, this.y + 49, 8, 9);

        // Robot feet
        ctx.fillStyle = "#00D9FF";
        ctx.fillRect(this.x + 7, this.y + 57, 12, 3);
        ctx.fillRect(this.x + 21, this.y + 57, 12, 3);
    }
}
