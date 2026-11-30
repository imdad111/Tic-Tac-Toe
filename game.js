/* ======================================================
   Tic-Tac-Toe — Module Pattern
   ====================================================== */

// ---------- Gameboard module ----------
const Gameboard = (() => {
    let cells = Array(9).fill('');

    const getCells = () => [...cells]; // a copy, so outside code can't change it

    const isFull = () => {
        // The board is full if no cell is empty
        return !cells.includes('');
    };

    const place = (index, symbol) => {
        if (cells[index] !== '') return false; // already taken
        cells[index] = symbol;
        return true;
    };

    const reset = () => {
        cells = Array(9).fill('');
    };

    return { getCells, place, isFull, reset };
})();

// ---------- Player factory ----------
const Player = (name, symbol) => {
    return { name, symbol };
};

// ---------- Game module ----------
const Game = (() => {
    const WIN_LINES = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6]             // diagonals
    ];

    let players = [];
    let currentPlayer = null;
    let gameOver = false;

    // Set up a fresh game
    const start = (name1, name2, symbol1) => {
        const symbol2 = symbol1 === 'X' ? 'O' : 'X';

        players = [Player(name1, symbol1), Player(name2, symbol2)];
        currentPlayer = players[0]; // player 1 always goes first
        gameOver = false;
        Gameboard.reset();
    };

    const getCurrentPlayer = () => currentPlayer;

    const switchPlayer = () => {
        if (currentPlayer === players[0]) {
            currentPlayer = players[1];
        } else {
            currentPlayer = players[0];
        }
    };

    // Returns the winning line (e.g. [0, 1, 2]) or null if nobody has won
    const findWinLine = () => {
        const board = Gameboard.getCells();

        for (const line of WIN_LINES) {
            const [a, b, c] = line;
            const threeInARow =
                board[a] !== '' &&
                board[a] === board[b] &&
                board[a] === board[c];

            if (threeInARow) return line;
        }
        return null;
    };

    // Returns an object describing what happened
    const playTurn = (index) => {
        if (gameOver) return { ok: false };

        const mover = currentPlayer;
        const placed = Gameboard.place(index, mover.symbol);
        if (!placed) return { ok: false };

        const winLine = findWinLine();
        if (winLine) {
            gameOver = true;
            return { ok: true, status: 'win', winner: mover, winLine, symbol: mover.symbol };
        }

        if (Gameboard.isFull()) {
            gameOver = true;
            return { ok: true, status: 'draw', symbol: mover.symbol };
        }

        switchPlayer();
        return { ok: true, status: 'next', symbol: mover.symbol };
    };

    return { start, playTurn, getCurrentPlayer };
})();


const Display = (() => {
    const dialog = document.getElementById('symbolDialog');
    const boardEl = document.getElementById('gameboard');
    const cellEls = [...document.querySelectorAll('.cell')];
    const msgEl = document.querySelector('.msg');
    const restartBtn = document.getElementById('restart');
    const name1Input = document.getElementById('player1Name');
    const name2Input = document.getElementById('player2Name');

    const setMessage = (text) => { msgEl.textContent = text; };

    const showTurn = (player) => {
        setMessage(`${player.name}'s turn (${player.symbol})`);
    };

    const renderMove = (index, symbol) => {
        const el = cellEls[index];
        el.textContent = symbol;
        el.classList.add('taken', symbol); //why is the subol is given as parameter
        el.disabled = true; // a taken button can't be clicked again
    };

    const highlightWin = (line) => {
        line.forEach(i => cellEls[i].classList.add('win'));



    };


    const disableButton=()=>{
        cellEls.forEach(el =>{
             el.disabled = true;
             el.classList.add("taken");
        })

    }

    const clearBoard = () => {
        cellEls.forEach(el => {
            el.textContent = '';
            el.className = 'cell';
            el.disabled = false;
        });
    };

    const showBoard = () => boardEl.classList.add('active');
    const hideBoard = () => boardEl.classList.remove('active');
    const showRestart = () => restartBtn.classList.add('active');
    const hideRestart = () => restartBtn.classList.remove('active');

    const openDialog = () => {
        hideBoard();
        hideRestart();
        setMessage('Player 1, pick your choice');
        dialog.showModal();
    };

    const getChosenSymbol = () => {
        return document.querySelector('input[name="symbol"]:checked').value;
    };

    // Read the names; use defaults if left empty
    const getNames = () => {
        return {
            name1: name1Input.value.trim() || 'Player 1',
            name2: name2Input.value.trim() || 'Player 2'
        };
    };

    // Event helpers: App decides what happens, Display just listens
    const onCellClick = (handler) => {
        cellEls.forEach((el) => {
            // data-value holds the cell's index (0 to 8)
            el.addEventListener('click', () => handler(Number(el.dataset.value)));
        });
    };

    const onDialogClose = (handler) => dialog.addEventListener('close', handler);
    const onRestart = (handler) => restartBtn.addEventListener('click', handler);

    // Stop the dialog from closing with the Escape key
    dialog.addEventListener('cancel', (e) => e.preventDefault());

    return {
        setMessage, showTurn, renderMove, highlightWin, clearBoard,
        showBoard, showRestart, hideRestart, openDialog,
        getChosenSymbol, getNames,
        onCellClick, onDialogClose, onRestart,disableButton
    };
})();

// ---------- App module (controller) ----------
const App = (() => {
    const startNewGame = () => {
        const { name1, name2 } = Display.getNames();
        const symbol1 = Display.getChosenSymbol();

        Game.start(name1, name2, symbol1);

        Display.clearBoard();
        Display.showBoard();
        Display.showRestart();
        Display.showTurn(Game.getCurrentPlayer());
    };

    const handleCellClick = (index) => {
        const result = Game.playTurn(index);
        if (!result.ok) return; // invalid click, ignore it

        Display.renderMove(index, result.symbol);

        if (result.status === 'win') {
            Display.highlightWin(result.winLine);
            Display.setMessage(`🎉 ${result.winner.name} (${result.winner.symbol}) wins!`);
            Display.disableButton();
        } else if (result.status === 'draw') {
            Display.setMessage("It's a draw!");
            Display.disableButton();
            
        } else {
            Display.showTurn(Game.getCurrentPlayer());
        }
    };

    const init = () => {
        Display.onDialogClose(startNewGame);     // Start Game button closes the dialog
        Display.onCellClick(handleCellClick);
        Display.onRestart(Display.openDialog);   // Restart button reopens the dialog
        Display.openDialog();                    // open on page load
    };

    return { init };
})();

App.init();