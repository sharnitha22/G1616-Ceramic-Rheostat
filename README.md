# G1616: CERAMIC RHEOSTAT

## Project Overview

G1616: Ceramic Rheostat is a 2D browser-based game developed using HTML5, CSS3, JavaScript, and HTML5 Canvas.

The game provides an interactive environment where players control a player object, avoid moving obstacles, manage lives, and achieve the required score to progress through two playable levels.

## Game Features

- 2D Canvas-based gameplay.
- Main menu with two level selection options.
- Player entity and moving block entities.
- Collision detection between the player and obstacles.
- Three starting lives.
- Score management.
- 120-second countdown timer.
- Two levels with level-based difficulty settings.
- Pause and resume functionality.
- Level completion and game-over states.
- Restart and replay functionality.
- Modular JavaScript project structure.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES Modules)
- HTML5 Canvas
- Visual Studio Code
- Git
- GitHub

## Project Structure

```text
G1616-CERAMIC-RHEOSTAT/
│
├── index.html
├── README.md
├── .gitignore
│
├── documentation/
│   └── phases/
│       ├── Phase-01.md
│       ├── Phase-02.md
│       ├── ...
│       └── Phase-20.md
│
├── styles/
│   ├── main.css
│   └── ui.css
│
└── src/
    ├── main.js
    │
    ├── config/
    │   ├── gameConfig.js
    │   ├── gameSettings.js
    │   └── configTest.js
    │
    ├── core/
    │   ├── game.js
    │   ├── gameState.js
    │   └── stateManager.js
    │
    ├── entities/
    │   ├── player.js
    │   └── block.js
    │
    ├── graphics/
    │   └── canvasRenderer.js
    │
    └── systems/
        ├── inputManager.js
        └── soundManager.js
```

## How to Run the Game

1. Open the project folder in Visual Studio Code.
2. Open the VS Code terminal.
3. Run the following command:

```powershell
python -m http.server 8000
```

4. Open your browser.
5. Visit:

```text
http://localhost:8000
```

6. The game main menu will appear.

## Game Configuration

| Setting | Value |
|---|---|
| Canvas Width | 480 pixels |
| Canvas Height | 270 pixels |
| Number of Levels | 2 |
| Starting Lives | 3 |
| Starting Score | 0 |
| Time Limit | 120 seconds |

## Development Documentation

The development process is organized into 20 documented phases.

All phase documents are available inside:

`documentation/phases/`

Each phase explains its objective, development activities, technologies, and outcome.

## Version Control

The project uses Git for version control and GitHub for remote repository management.

**GitHub Repository:**  
https://github.com/sharnitha22/G1616-Ceramic-Rheostat

## Project Status

**Status: Completed**

The two-level 2D game has been implemented, and the project source code and 20-phase documentation are maintained in the GitHub repository.

## Developed As

A college 2D game development project titled **G1616: Ceramic Rheostat**.