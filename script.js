const cells = document.querySelectorAll(".cell");
const turnElement = document.getElementById("turn");
const restartButton = document.getElementById("restart");

const winningPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]             
];

let board;        
let turn;         
let gameOver;

function startGame() {
    board = Array(9).fill("");
    turn = { player: 1, symbol: "X" };
    gameOver = false;
    cells.forEach((cell, i) => {
        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("win");
        delete cell.dataset.mark;
        cell.setAttribute("aria-label", `${cellName(i)}, empty`);
    });
    renderPlayerTurn();
}

function cellName(i) {
    return `Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}`;
}

function switchTurn() {
    const nextIsTwo = turn.player === 1;
    turn.player = nextIsTwo ? 2 : 1;
    turn.symbol = nextIsTwo ? "O" : "X";
}

function evaluateGameForWinner() {
    for (const pattern of winningPatterns) {
        const [a, b, c] = pattern;
        if (board[a] !== "" && board[a] === board[b] && board[b] === board[c]) {
            return { player: board[a] === "X" ? 1 : 2, pattern };
        }
    }
    return null;
}

function setStatus(text, player, state) {
    turnElement.textContent = text;
    turnElement.dataset.player = player || "";
    turnElement.dataset.state = state || "";
}

function renderPlayerTurn() {
    setStatus(`Player ${turn.player}'s turn (${turn.symbol})`, turn.player);
}

function renderPlayerWin(result) {
    setStatus(`Player ${result.player} won!`, result.player, "won");
    cells.forEach((cell) => {
        if (result.pattern.includes(Number(cell.dataset.idx))) {
            cell.classList.add("win");
        }
    });
}

function disableAllCells() {
    cells.forEach((cell) => { cell.disabled = true; });
}

function clickHandler(e) {
    const cell = e.currentTarget;
    const index = Number(cell.dataset.idx);
    if (gameOver || board[index] !== "") return;

    board[index] = turn.symbol;
    cell.textContent = turn.symbol;
    cell.dataset.mark = turn.symbol;
    cell.disabled = true;
    cell.setAttribute("aria-label", `${cellName(index)}, ${turn.symbol}`);

    const result = evaluateGameForWinner();
    if (result) {
        gameOver = true;
        renderPlayerWin(result);
        disableAllCells();
        return;
    }
    if (board.every((v) => v !== "")) {
        gameOver = true;
        setStatus("It's a draw!", null, "draw");
        return;
    }
    switchTurn();
    renderPlayerTurn();
}

cells.forEach((cell) => cell.addEventListener("click", clickHandler));
restartButton.addEventListener("click", startGame);
startGame();
