
/**
 * G1616: CERAMIC RHEOSTAT
 * Sound effects manager
 */

let audioContext = null;

export function initializeSound() {
    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    if (!audioContext) {
        audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }
}

function playTone(frequency, duration, type = "square") {
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.15, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}

export function playHitSound() {
    playTone(150, 0.2, "sawtooth");
}

export function playScoreSound() {
    playTone(700, 0.12);
}

export function playGameOverSound() {
    playTone(250, 0.3, "triangle");

    setTimeout(() => {
        playTone(120, 0.5, "triangle");
    }, 250);
}

export function playLevelCompleteSound() {
    playTone(500, 0.15);
    setTimeout(() => playTone(700, 0.15), 150);
    setTimeout(() => playTone(900, 0.3), 300);
}
