const cells = document.querySelectorAll('.cell');
const statusText = document.querySelector('#statusText');
const restartBtn = document.querySelector('#restartBtn');
const winConditions = [
    // linhas
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // colunas
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // diagonais
    [0, 4, 8],
    [2, 4, 6]
];
let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;

initializeGame();

function initializeGame() {
    cells.forEach(cell => cell.addEventListener('click', cellClicked));
    restartBtn.addEventListener('click', restartGame);
    statusText.textContent = `Turno do jogador ${currentPlayer}`;
    gameActive = true;
}

function cellClicked() {
    const cellIndex = this.getAttribute('cellIndex');

    // uppdate cell if there is nothing there
    if(options[cellIndex] !== "" || !gameActive) {
        return;
    }

    updateCell(this, cellIndex);
    checkWinner();
}

function updateCell(cell, index) {
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;

    
    
}

function changePlayer() {
    currentPlayer = (currentPlayer === "X") ? "O" : "X";
    statusText.textContent = `Turno do jogador ${currentPlayer}`;
}

function checkWinner() {
    let roundWon = false;
    
    // iterate through win conditions, if all three cells match, set roundWon to true
    for(let i = 0; i < winConditions.length; i++){
        const condition = winConditions[i];
        const cellA = options[condition[0]];
        const cellB = options[condition[1]];
        const cellC = options[condition[2]];
        
        if(cellA === "" || cellB === "" || cellC === ""){
            continue;
        }
        
        if(cellA === cellB && cellB === cellC){
            roundWon = true;
            break;
        }
    }
    
    if(roundWon) {

        statusText.textContent = `Jogador ${currentPlayer} venceu!`;
        gameActive = false;

        statusText.classList.add('winner');
        return;
    } else if(!options.includes("")) {
        statusText.textContent = "Empate!";
        gameActive = false;
        return;
    } else {
        // if no winner and no draw, change player
        changePlayer();
    }
}

function restartGame() {
    currentPlayer = "X";
    options = ["", "", "", "", "", "", "", "", ""];
    statusText.textContent = `Turno do jogador ${currentPlayer}`;
    cells.forEach(cell => cell.textContent = "");
    gameActive = true;
    statusText.classList.remove('winner');
}

