
/**
 * G1616: CERAMIC RHEOSTAT
 * Main game configuration
 */

export const GAME_CONFIG = {
    title: "G1616: CERAMIC RHEOSTAT",

    canvas: {
        width: 480,
        height: 270
    },

    levels: {
        total: 2,
        firstLevel: 1,
        lastLevel: 2,

        targetScores: {
            1: 500,
            2: 1000
        },

        obstacleSpeeds: {
            1: 2,
            2: 3.5
        }
    },

    gameplay: {
        startingLives: 3,
        startingScore: 0,
        timeLimit: 120
    },

    display: {
        backgroundColor: "#161b22",
        gridColor: "#222a35",
        borderColor: "#394454",
        pixelArt: true
    }
};
