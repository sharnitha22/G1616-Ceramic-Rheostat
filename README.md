# G1616: CERAMIC RHEOSTAT

A 2D pixel-art HTML5 Canvas puzzle-action game built with vanilla **HTML5**, **CSS3**, and modular **JavaScript**.

## Concept & Core Mechanics

Step into Sector **G1616**, an industrial ceramic electrical lab where unstable polarity blocks ride along powered conveyors:

- **Ceramic Rheostat Control**: Slide the ceramic rheostat wiper (with keyboard or mouse) to regulate conveyor speeds in real time.
- **Polarity Blocks (`+` / `-`)**: Manage Positive (`+`) and Negative (`-`) ceramic charge blocks moving across the tracks.
- **Opposite Polarity Matching & Stable Bridges**: Pair `+` and `-` blocks across circuit gaps to weld a **Stable Bridge**. Same-polarity collisions trigger a short circuit!
- **2 Playable Levels**:
  - **Level 1**: Master rheostat speed control, polarity matching, and stable bridge formation.
  - **Level 2**: Navigate multi-lane conveyors while dodging **moving thermal crack lines** that threaten unstabilized blocks and bridges.
- **Score, Timer & States**: Track your score, combo streaks, and countdown timer with Title, Level Clear, Win, Lose, and Restart screens.

## Folder Structure

```text
G1616-CERAMIC-RHEOSTAT/
├── index.html          # Main HTML5 entry point & game canvas
├── README.md           # Project overview and run instructions
├── .gitignore          # Files ignored by Git
├── styles/             # CSS layout & UI styles
└── src/                # Modular ES6 JavaScript game source
    ├── config/         # Game constants, colors, and tuning values
    ├── core/           # Game state machine, loop, and input manager
    ├── graphics/       # Pixel-art engine, sprite matrices, and particles
    ├── entities/       # Rheostat, conveyors, blocks, bridges, thermal cracks
    ├── systems/        # Polarity matching, collisions, score & timer
    ├── levels/         # Level manager and Level 1 & Level 2 configs
    └── ui/             # In-game HUD and game screens
```

## How to Run Locally

Because the project uses ES6 JavaScript modules (`type="module"`), run it through a local web server rather than double-clicking `index.html`:

1. **VS Code Live Server (Recommended for Beginners)**
   - Open this folder in Visual Studio Code.
   - Install the **Live Server** extension.
   - Right-click `index.html` and select **Open with Live Server**.
2. **PowerShell Built-in HTTP Test Server**
   - Or use any lightweight static server (such as `npx serve` or `python -m http.server 8080`) and visit `http://localhost:8080`.

## Controls (Planned)

- **Mouse**: Drag the Ceramic Rheostat wiper, click lanes/blocks to route, click UI buttons.
- **Keyboard**: `A`/`D` or `ArrowLeft`/`ArrowRight` to adjust the rheostat, `Space`/`Enter` to route/release blocks, `P`/`Esc` to pause, `R` to restart.

## Development Status

- **Phase 1**: Repository Setup & HTML5 Shell (In Progress)
