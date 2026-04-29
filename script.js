// Symbols para las cartas (pares)
const symbols = ['🎮', '🚀', '⭐', '🌙', '🔥', '💎', '🎯', '🎪'];

// Estado del juego
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timerInterval = null;
let seconds = 0;
let gameStarted = false;

// Elementos del DOM
const gameBoard = document.getElementById('gameBoard');
const movesDisplay = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const pairsDisplay = document.getElementById('pairs');
const restartBtn = document.getElementById('restartBtn');
const winMessage = document.getElementById('winMessage');
const finalMoves = document.getElementById('finalMoves');
const finalTime = document.getElementById('finalTime');
const playAgainBtn = document.getElementById('playAgainBtn');

// Inicializar el juego
function initGame() {
    // Reiniciar estado
    cards = [...symbols, ...symbols]; // Duplicar símbolos para crear pares
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    seconds = 0;
    gameStarted = false;
    
    // Detener timer
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    // Actualizar display
    updateStats();
    
    // Ocultar mensaje de victoria
    winMessage.classList.remove('show');
    
    // Mezclar y crear cartas
    shuffleArray(cards);
    createBoard();
}

// Mezclar array (Fisher-Yates)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Crear el tablero
function createBoard() {
    gameBoard.innerHTML = '';
    
    cards.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.index = index;
        card.dataset.symbol = symbol;
        
        card.innerHTML = `
            <div class="card-face card-front"></div>
            <div class="card-face card-back">${symbol}</div>
        `;
        
        card.addEventListener('click', () => flipCard(card));
        gameBoard.appendChild(card);
    });
}

// Voltear carta
function flipCard(card) {
    // No permitir si ya estáflipped o matched
    if (card.classList.contains('flipped') || 
        card.classList.contains('matched') ||
        flippedCards.length >= 2) {
        return;
    }
    
    // Iniciar timer en el primer click
    if (!gameStarted) {
        gameStarted = true;
        startTimer();
    }
    
    // Voltear carta
    card.classList.add('flipped');
    flippedCards.push(card);
    
    // Verificar si hay 2 cartasflipped
    if (flippedCards.length === 2) {
        moves++;
        updateStats();
        checkMatch();
    }
}

// Verificar si hay match
function checkMatch() {
    const [card1, card2] = flippedCards;
    const symbol1 = card1.dataset.symbol;
    const symbol2 = card2.dataset.symbol;
    
    if (symbol1 === symbol2) {
        // Match encontrado
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        updateStats();
        flippedCards = [];
        
        // Verificar victoria
        if (matchedPairs === symbols.length) {
            setTimeout(showWin, 500);
        }
    } else {
        // No hay match - voltear de vuelta
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

// Actualizar estadísticas
function updateStats() {
    movesDisplay.textContent = moves;
    pairsDisplay.textContent = `${matchedPairs}/8`;
    timerDisplay.textContent = formatTime(seconds);
}

// Timer
function startTimer() {
    timerInterval = setInterval(() => {
        seconds++;
        updateStats();
    }, 1000);
}

// Formatear tiempo
function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Mostrar mensaje de victoria
function showWin() {
    clearInterval(timerInterval);
    finalMoves.textContent = moves;
    finalTime.textContent = formatTime(seconds);
    winMessage.classList.add('show');
}

// Event listeners
restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// Iniciar juego al cargar
initGame();