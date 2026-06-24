// State variables
let timeLeft = 25 * 60; // 25 minutes in seconds
let timerId = null;

// DOM Elements
const display = document.getElementById('display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');

// Function to update the countdown display
function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    
    // Pad single digits with a leading zero
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');
    
    display.textContent = `${formattedMinutes}:${formattedSeconds}`;
}

// Function to start the timer
function startTimer() {
    if (timerId !== null) return; // Prevent multiple intervals

    timerId = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft === 0) {
            clearInterval(timerId);
            timerId = null;
            alert("Time's up! Take a break.");
            resetTimer();
        }
    }, 1000);

    // Toggle button states
    startBtn.disabled = true;
    pauseBtn.disabled = false;
}

// Function to pause the timer
function pauseTimer() {
    clearInterval(timerId);
    timerId = null;
    
    startBtn.disabled = false;
    pauseBtn.disabled = true;
}

// Function to reset the timer
function resetTimer() {
    clearInterval(timerId);
    timerId = null;
    timeLeft = 25 * 60;
    updateDisplay();

    startBtn.disabled = false;
    pauseBtn.disabled = true;
}

// Event Listeners
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// Initial display setup
updateDisplay();