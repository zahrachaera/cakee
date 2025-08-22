const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const startButton = document.getElementById('startButton');

const baseSpeed = 3;
let speed = baseSpeed;
let cakes = [];
let movingCake;
let isMovingRight = true;
let score = 0;
let isGameOver = true;
let gameInterval;
let gameAnimationFrame;

// Function to start or restart the game
function startGame() {
    isGameOver = false;
    score = 0;
    scoreDisplay.textContent = score;
    cakes = [];
    speed = baseSpeed;
    isMovingRight = true;
    
    // Add the base cake (plate)
    cakes.push({
        x: canvas.width / 2 - 50,
        y: canvas.height - 50,
        width: 100,
        height: 20
    });

    createMovingCake();
    
    // Hide the start button and listen for input
    startButton.style.display = 'none';
    document.addEventListener('keydown', handleInput);
    document.addEventListener('click', handleInput);

    gameLoop();
}

// Create a new moving cake
function createMovingCake() {
    const lastCake = cakes[cakes.length - 1];
    movingCake = {
        x: isMovingRight ? -lastCake.width : canvas.width,
        y: lastCake.y - 25,
        width: lastCake.width,
        height: 25
    };
    isMovingRight = !isMovingRight;
}

// Main game loop using requestAnimationFrame for smooth animation
function gameLoop() {
    if (isGameOver) {
        return;
    }
    
    update();
    draw();
    gameAnimationFrame = requestAnimationFrame(gameLoop);
}

// Update game state
function update() {
    const lastCake = cakes[cakes.length - 1];
    
    // Move the new cake
    if (isMovingRight) {
        movingCake.x += speed;
        if (movingCake.x > canvas.width) {
            movingCake.x = -movingCake.width;
        }
    } else {
        movingCake.x -= speed;
        if (movingCake.x < -movingCake.width) {
            movingCake.x = canvas.width;
        }
    }
}

// Handle player input (click or keypress)
function handleInput(event) {
    if (isGameOver) return;
    
    if (event.type === 'click' || event.key === ' ' || event.key === 'Enter') {
        placeCake();
    }
}

// Place the moving cake
function placeCake() {
    const lastCake = cakes[cakes.length - 1];
    const dx = Math.abs(movingCake.x - lastCake.x);
    
    // Calculate the overlap
    const overlap = lastCake.width - dx;
    
    if (overlap > 0) {
        // Successful placement
        score++;
        scoreDisplay.textContent = score;
        
        // Adjust the new cake based on overlap
        const newWidth = overlap;
        let newX = movingCake.x;
        
        // If the new cake is to the right
        if (movingCake.x > lastCake.x) {
            newX = movingCake.x;
        } else {
            newX = lastCake.x - (newWidth - (movingCake.x - lastCake.x));
        }

        cakes.push({
            x: newX,
            y: movingCake.y,
            width: newWidth,
            height: 25
        });

        // Speed up the game
        speed += 0.1;
        
        // Create the next cake
        createMovingCake();
    } else {
        // Game Over: no overlap
        gameOver();
    }
}

// Draw everything on the canvas
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw the cakes
    cakes.forEach((cake, index) => {
        if (index === 0) { // The base plate
            ctx.fillStyle = '#b79a83';
        } else {
            ctx.fillStyle = `hsl(${index * 50 % 360}, 70%, 60%)`;
        }
        ctx.fillRect(cake.x, cake.y, cake.width, cake.height);
    });
    
    // Draw the moving cake
    if (movingCake) {
        ctx.fillStyle = `hsl(${cakes.length * 50 % 360}, 70%, 60%)`;
        ctx.fillRect(movingCake.x, movingCake.y, movingCake.width, movingCake.height);
    }
    
    // Draw score and "Game Over" message
    if (isGameOver && cakes.length > 1) {
        ctx.fillStyle = 'red';
        ctx.font = '40px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Game Over', canvas.width / 2, canvas.height / 2);
    }
}

// Game Over state
function gameOver() {
    isGameOver = true;
    cancelAnimationFrame(gameAnimationFrame);
    startButton.style.display = 'block';
    document.removeEventListener('keydown', handleInput);
    document.removeEventListener('click', handleInput);
    draw(); // Final draw to show the last state
}

// Event listener for the start button
startButton.addEventListener('click', startGame);

// Draw initial screen
function drawStartScreen() {
    ctx.fillStyle = '#444';
    ctx.font = '24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Tekan "Mulai" untuk bermain', canvas.width / 2, canvas.height / 2);
}

drawStartScreen();