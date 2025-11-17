class WordGuessingGame {
    constructor() {
        this.words = [
            'JAVASCRIPT', 'DEVELOPER', 'COMPUTER', 'KEYBOARD', 'MONITOR',
            'SOFTWARE', 'HARDWARE', 'INTERNET', 'BROWSER', 'FUNCTION',
            'VARIABLE', 'CONSOLE', 'ELEMENT', 'PROGRAMMING', 'ALGORITHM'
        ];
        this.secretWord = '';
        this.guessedLetters = new Set();
        this.maxAttempts = 6;
        this.attemptsLeft = this.maxAttempts;
        this.gameActive = true;

        this.wordDisplay = document.getElementById('word-display');
        this.attemptsElement = document.getElementById('attempts');
        this.wordLengthElement = document.getElementById('word-length');
        this.messageElement = document.getElementById('message');
        this.keyboard = document.querySelector('.keyboard');
        this.newGameBtn = document.getElementById('new-game');

        this.initializeGame();
        this.setupEventListeners();
    }

    initializeGame() {
        this.secretWord = this.words[Math.floor(Math.random() * this.words.length)];
        this.guessedLetters.clear();
        this.attemptsLeft = this.maxAttempts;
        this.gameActive = true;
        
        this.updateWordDisplay();
        this.attemptsElement.textContent = this.attemptsLeft;
        this.wordLengthElement.textContent = this.secretWord.length;
        this.messageElement.textContent = '';
        this.messageElement.className = 'message';
        
        this.createKeyboard();
    }

    createKeyboard() {
        this.keyboard.innerHTML = '';
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        
        for (let letter of alphabet) {
            const button = document.createElement('button');
            button.className = 'letter-btn';
            button.textContent = letter;
            button.dataset.letter = letter;
            this.keyboard.appendChild(button);
        }
    }

    setupEventListeners() {
        this.keyboard.addEventListener('click', (e) => {
            if (e.target.classList.contains('letter-btn') && this.gameActive) {
                this.makeGuess(e.target.dataset.letter);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (!this.gameActive) return;
            
            const key = e.key.toUpperCase();
            if (/^[A-Z]$/.test(key)) {
                const button = Array.from(this.keyboard.children).find(
                    btn => btn.dataset.letter === key && !btn.disabled
                );
                if (button) {
                    this.makeGuess(key);
                }
            }
        });

        this.newGameBtn.addEventListener('click', () => this.initializeGame());
    }

    makeGuess(letter) {
        if (!this.gameActive || this.guessedLetters.has(letter)) return;

        this.guessedLetters.add(letter);
        const button = Array.from(this.keyboard.children).find(
            btn => btn.dataset.letter === letter
        );

        if (this.secretWord.includes(letter)) {
            button.classList.add('correct');
            this.updateWordDisplay();
            
            if (this.checkWin()) {
                this.endGame(true);
                return;
            }
        } else {
            button.classList.add('wrong');
            this.attemptsLeft--;
            this.attemptsElement.textContent = this.attemptsLeft;
            
            if (this.attemptsLeft <= 0) {
                this.endGame(false);
                return;
            }
        }
        
        button.disabled = true;
    }

    updateWordDisplay() {
        const display = [];
        for (const letter of this.secretWord) {
            display.push(this.guessedLetters.has(letter) ? letter : '_');
        }
        this.wordDisplay.textContent = display.join(' ');
    }

    checkWin() {
        return [...this.secretWord].every(letter => this.guessedLetters.has(letter));
    }

    endGame(isWin) {
        this.gameActive = false;
        
        if (isWin) {
            this.messageElement.textContent = `Congratulations! You've guessed the word: ${this.secretWord}`;
            this.messageElement.className = 'message success';
        } else {
            this.messageElement.textContent = `Game Over! The word was: ${this.secretWord}`;
            this.wordDisplay.textContent = this.secretWord.split('').join(' ');
        }
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new WordGuessingGame();
});
