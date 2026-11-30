# 🕷️ Tic-Tac-Toe

A two-player Tic-Tac-Toe game with a comic-book, Spider-Verse-inspired look. It is built with plain HTML, CSS and JavaScript, with no frameworks or dependencies.

> 🤖 **AI Disclosure:** Most of this project, including the code, styling and this README, was created with AI assistance from [Claude](https://claude.ai) by Anthropic. I reviewed, tested and put it together myself.

## Features

- Two-player mode on the same device
- Custom player names (defaults to Player 1 / Player 2)
- Player 1 chooses X or O, and Player 2 gets the other symbol
- Automatic win and draw detection, with the winning line highlighted
- Restart button that reopens the setup dialog
- Responsive layout for phones, tablets and desktops
- Keyboard-friendly (real buttons, visible focus outlines)
- Respects `prefers-reduced-motion`
- Comic-style visuals: rotating web background, halftone dots, dangling spider, "thwip" ripples and a glitch effect on the title

## Tech Stack

- **HTML5**: structure, using the `<dialog>` element for the setup screen
- **CSS3**: custom properties, grid, animations, `clamp()` responsive sizing
- **JavaScript (ES6)**: module pattern with no libraries

## Project Structure

```
Tic-Tac-Toe/
├── index.html   # Page layout and setup dialog
├── style.css    # Theme, layout, animations, responsive rules
├── game.js      # Game logic and UI
└── README.md
```

## Code Overview

`game.js` is split into small modules, each with one job:

| Module | Role |
|---|---|
| `Gameboard` | Stores the 9 cells and handles placing marks, checking if the board is full, and resetting |
| `Player` | Factory that creates a player with a name and symbol |
| `Game` | Turn order, win-line checking (8 winning combinations), and draw detection |
| `Display` | All DOM updates: rendering moves, messages, the dialog and the buttons |
| `App` | Controller that connects the game logic to the display |

## How to Run

```bash
git clone https://github.com/imdad111/Tic-Tac-Toe.git
cd Tic-Tac-Toe
```

Open `index.html` in any modern browser. No install or build step is needed. An internet connection is only needed to load the Google Font.

## How to Play

1. Enter both player names (optional) and pick X or O for Player 1.
2. Click **Start Game**.
3. Players take turns clicking an empty square. Player 1 goes first.
4. Get three marks in a row (horizontal, vertical or diagonal) to win.
5. If all 9 squares fill up with no winner, it's a draw.
6. Click **Restart** to start a new game.

## Sources & Credits

- **Code, design & README:** Mostly generated with AI ([Claude](https://claude.ai) by Anthropic)
- **Font:** [Bangers](https://fonts.google.com/specimen/Bangers) by Vernon Adams, via Google Fonts (Open Font License)
- **Game rules:** [Wikipedia: Tic-tac-toe](https://en.wikipedia.org/wiki/Tic-tac-toe)
- **Theme:** Fan-made visual style inspired by Spider-Man / Spider-Verse. This project is unofficial and not affiliated with Marvel or Sony.

## Future Ideas

- Play vs computer (AI opponent)
- Score tracking across rounds
- Sound effects

## Author

**imdad111**: [GitHub](https://github.com/imdad111)
