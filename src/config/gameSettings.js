
/**
 * G1616: CERAMIC RHEOSTAT
 * Gameplay settings
 */

export const GAME_SETTINGS = {
  blockSize: 20,

  rheostat: {
    minResistance: 1,
    maxResistance: 10,
    initialResistance: 5
  },

  conveyor: {
    minSpeed: 1,
    maxSpeed: 5,
    initialSpeed: 3
  },

  thermalCracks: {
    enabledInLevel1: false,
    enabledInLevel2: true
  }
};
