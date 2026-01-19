let gameBoard = [
    "", "", "",
    "", "", "",
    "", "", ""
];

let currentPlayer = "X";
let gameActive = true;

const buttons = document.querySelectorAll(".board button");
const restartBtn = document.getElementById("restart");

const winDiv = document.createElement("div");
winDiv.className = "WinText";
winDiv.innerHTML = `Current Turn: ${currentPlayer}`;
const gameBody = document.querySelector(".gameBody");
gameBody.appendChild(winDiv)

function renderBoard() {
    buttons.forEach((btn, index) => {
        btn.textContent = gameBoard[index];
        btn.disabled = gameBoard[index] !== "";
    });
}

function handleMove(position) {
    if (!gameActive || gameBoard[position] !== "") return;

    gameBoard[position] = currentPlayer;

    if (checkWin()) {
        gameActive = false;
        highlightWin();
        return;
    }

    if (gameBoard.every(cell => cell !== "")) {
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    winDiv.innerHTML = `Current Turn: ${currentPlayer}`;
}

function checkWin() {
    const conditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    return conditions.some(([a, b, c]) =>
        gameBoard[a] === currentPlayer &&
        gameBoard[b] === currentPlayer &&
        gameBoard[c] === currentPlayer
    );
}

function highlightWin() {
    const conditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    conditions.forEach(([a, b, c]) => {
        if (
            gameBoard[a] === currentPlayer &&
            gameBoard[b] === currentPlayer &&
            gameBoard[c] === currentPlayer
        ) {
            winDiv.innerHTML = `${currentPlayer} Wins the Game!!!`;

            buttons[a].classList.add("win");
            buttons[b].classList.add("win");
            buttons[c].classList.add("win");
        }
    });
}

buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
        handleMove(index);
        renderBoard();
    });
});

restartBtn.addEventListener("click", () => {
    gameBoard = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    winDiv.innerHTML = `Current Turn: ${currentPlayer}`;

    buttons.forEach(btn => {
        btn.classList.remove("win");
        btn.disabled = false;
    });

    renderBoard();
});

renderBoard();
