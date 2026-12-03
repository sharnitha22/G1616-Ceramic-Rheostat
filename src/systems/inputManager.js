
const keys = {
    left: false,
    right: false
};

export function initializeInput() {
    window.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
            keys.left = true;
            event.preventDefault();
        }

        if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
            keys.right = true;
            event.preventDefault();
        }
    });

    window.addEventListener("keyup", (event) => {
        if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
            keys.left = false;
        }

        if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
            keys.right = false;
        }
    });
}

export function getMovementDirection() {
    if (keys.left && !keys.right) return -1;
    if (keys.right && !keys.left) return 1;

    return 0;
}
