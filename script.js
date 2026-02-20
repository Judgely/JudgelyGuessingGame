// ==========================================
// WORD GUESSING GAME - JavaScript Logic
// ==========================================

// Array of possible secret words
const wordArray = [
    'apple', 'banana', 'orange', 'grape', 'mango',
    'peach', 'kiwi', 'lemon', 'cherry', 'berry',
    'melon', 'papaya', 'guava', 'plum', 'pear'
];

// Game state variables
let secretWord = '';
let attemptsRemaining = 5;
let maxAttempts = 5;
let gameOver = false;
let previousGuesses = [];

// Browser DOM elements (interacting with browser's object hierarchy)
const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const restartBtn = document.getElementById('restartBtn');
const messageDiv = document.getElementById('message');
const attemptsLeftDiv = document.getElementById('attemptsLeft');
const wordLengthDiv = document.getElementById('wordLength');
const hintBox = document.getElementById('hintBox');
const guessList = document.getElementById('guessList');
const previousGuessesContainer = document.getElementById('previousGuessesContainer');

// ==========================================
// INITIALIZE GAME
// ==========================================
function initializeGame() {
    // Randomly select a secret word from the array
    const randomIndex = Math.floor(Math.random() * wordArray.length);
    secretWord = wordArray[randomIndex];
    
    // Reset game variables
    attemptsRemaining = maxAttempts;
    gameOver = false;
    previousGuesses = [];
    
    // Update UI
    updateAttemptsDisplay();
    wordLengthDiv.textContent = secretWord.length;
    hintBox.textContent = `💡 Hint: The word starts with '${secretWord.charAt(0).toUpperCase()}'`;
    messageDiv.textContent = 'Enter your guess and click Submit!';
    messageDiv.className = 'info';
    guessInput.value = '';
    guessInput.disabled = false;
    submitBtn.disabled = false;
    guessList.innerHTML = '';
    previousGuessesContainer.style.display = 'none';
    
    // Reset background color
    document.body.className = '';
    
    // Log secret word to console for testing
    console.log('🎮 New game started!');
    console.log('Secret word:', secretWord);
    console.log('Word length:', secretWord.length);
    
    // Focus on input field
    guessInput.focus();
}

// ==========================================
// UPDATE ATTEMPTS DISPLAY
// ==========================================
function updateAttemptsDisplay() {
    attemptsLeftDiv.textContent = attemptsRemaining;
    
    // Change color based on attempts remaining
    if (attemptsRemaining <= 1) {
        attemptsLeftDiv.style.color = '#dc3545';
    } else if (attemptsRemaining <= 2) {
        attemptsLeftDiv.style.color = '#ffc107';
    } else {
        attemptsLeftDiv.style.color = '#1e4d8c';
    }
}

// ==========================================
// DISPLAY MESSAGE
// ==========================================
function displayMessage(message, type) {
    messageDiv.textContent = message;
    messageDiv.className = type;
    
    // Add animation
    if (type === 'success') {
        messageDiv.classList.add('pulse');
    } else if (type === 'error') {
        messageDiv.classList.add('shake');
    }
    
    // Remove animation class after animation completes
    setTimeout(() => {
        messageDiv.classList.remove('shake', 'pulse');
    }, 500);
}

// ==========================================
// UPDATE PREVIOUS GUESSES DISPLAY
// ==========================================
function updatePreviousGuesses() {
    // Show the previous guesses container if there are guesses
    if (previousGuesses.length > 0) {
        previousGuessesContainer.style.display = 'block';
        
        // Clear existing list
        guessList.innerHTML = '';
        
        // Loop through previous guesses and display them
        for (let i = 0; i < previousGuesses.length; i++) {
            const guessItem = document.createElement('div');
            guessItem.className = 'guess-item';
            guessItem.textContent = previousGuesses[i];
            guessList.appendChild(guessItem);
        }
    }
}

// ==========================================
// PROCESS GUESS
// ==========================================
function processGuess() {
    // Check if game is already over
    if (gameOver) {
        displayMessage('Game is over! Click Restart to play again.', 'info');
        return;
    }
    
    // Get user input and apply string methods
    let userGuess = guessInput.value;
    userGuess = userGuess.trim(); // Remove whitespace from both ends
    userGuess = userGuess.toLowerCase(); // Convert to lowercase for case-insensitive comparison
    
    // Add to previous guesses array (even if empty for Scenario 5)
    previousGuesses.push(userGuess || '(empty)');
    updatePreviousGuesses();
    
    // Clear input field
    guessInput.value = '';
    
    // Check if guess is correct using if-else statement
    if (userGuess === secretWord) {
        // CORRECT GUESS - User wins!
        gameOver = true;
        displayMessage('Congratulations! You guessed the secret word!', 'success');
        guessInput.disabled = true;
        submitBtn.disabled = true;
        
        // Change background color to green
        document.body.className = 'win';
        
        console.log('✅ Game won!');
    } else {
        // INCORRECT GUESS (including empty input per Scenario 5)
        attemptsRemaining--;
        updateAttemptsDisplay();
        
        // Check if user has attempts remaining
        if (attemptsRemaining > 0) {
            // User still has attempts
            let plural = attemptsRemaining === 1 ? 'attempt' : 'attempts';
            displayMessage(
                `Incorrect guess. You have ${attemptsRemaining} ${plural} left. Try again!`,
                'error'
            );
            guessInput.focus();
            
            console.log(`Incorrect guess: "${userGuess}". Attempts remaining: ${attemptsRemaining}`);
        } else {
            // User has run out of attempts - Game over!
            gameOver = true;
            displayMessage(
                `Game over! The secret word was '${secretWord}'.`,
                'error'
            );
            guessInput.disabled = true;
            submitBtn.disabled = true;
            
            // Change background color to red
            document.body.className = 'lose';
            
            console.log('❌ Game lost! No attempts remaining.');
        }
    }
}

// ==========================================
// EVENT LISTENERS (Browser Interaction)
// ==========================================

// Submit button click event
submitBtn.addEventListener('click', function() {
    processGuess();
});

// Restart button click event
restartBtn.addEventListener('click', function() {
    console.log('🔄 Restarting game...');
    initializeGame();
});

// Allow Enter key to submit guess (keyboard interaction)
guessInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        processGuess();
    }
});

// Input field focus animation
guessInput.addEventListener('focus', function() {
    this.style.borderColor = '#4a90d9';
});

guessInput.addEventListener('blur', function() {
    this.style.borderColor = '#d9cdb8';
});

// ==========================================
// START THE GAME ON PAGE LOAD
// ==========================================
window.addEventListener('load', function() {
    console.log('=================================');
    console.log('WORD GUESSING GAME');
    console.log('=================================');
    initializeGame();
});

// ==========================================
// ADDITIONAL FEATURES DEMONSTRATION
// ==========================================

// Console logging for debugging
console.log('Available words:', wordArray);
console.log('Total words in array:', wordArray.length);

// Example of using loops to verify all words are lowercase
console.log('Verifying word format...');
for (let i = 0; i < wordArray.length; i++) {
    if (wordArray[i] !== wordArray[i].toLowerCase()) {
        console.warn(`Word at index ${i} is not lowercase: ${wordArray[i]}`);
    }
}
console.log('Word format verification complete!');
