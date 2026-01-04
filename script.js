    import { gameState } from "./gameEngine/state/gamestate.js";
    import { initBricks } from "./gameEngine/bricks/initBricks.js";
    import { update } from "./gameEngine/physic/update.js";
    import { audioManager } from "./gameEngine/utils/audio.js";
    import { updateParticles } from "./gameEngine/visuals/particles.js";

    const gameWindow = document.querySelector("main");
    const scoreElement = document.querySelector('#score');
    const livesElement = document.querySelector('#lives');
    const timerElement = document.querySelector('#timer');
    const levelElement = document.querySelector('#level');
    
    const pauseMenu = document.querySelector('#pause-menu');
    const btnContinue = document.querySelector('#btn-continue');
    const btnRestart = document.querySelector('#btn-restart');

    const gameOverMenu = document.querySelector('#game-over-menu');
    const btnRestartGameOver = document.querySelector('#btn-restart-gameover');
    
    const levelCompleteMenu = document.querySelector('#level-complete-menu');
    const btnNextLevel = document.querySelector('#btn-next-level');


    function init() {
        // Init Game State
        gameState.running = true;
        gameState.isPaused = false;
        gameState.gameOver = false;
        gameState.level = 1;
        gameState.score = 0;
        gameState.lives = 3;
        gameState.timerAccumulator = 0; // Reset timer
        
        startGameLevel(1);
        
        // Start Loop
        requestAnimationFrame(gameLoop);
    }

    // Helper to setup a level (called on init or next level)
    export function startGameLevel(level) { // Exporting for usage in update.js if needed, or controlled via state
        gameState.level = level;
        
        // Clear existing elements in DOM (Bricks, Particles)... 
        // Be careful not to delete HUD or Paddle/Ball if we reuse them. 
        // Simplest strategy: Remove dynamic ones.
        document.querySelectorAll('.brick').forEach(el => el.remove());
        document.querySelectorAll('.particle').forEach(el => el.remove()); // in case we add class later

        // Reset Ball
        if(!gameState.ball.element) createBall();
        resetBallPosition();

        // Reset Paddle
        if(!gameState.paddle.element) createPaddle();
        
        // Create Bricks
        initBricks(level);
        gameState.bricks.forEach(brick => {
            const brickDiv = document.createElement('div');
            brickDiv.id = `brick-${brick.id}`;
            brickDiv.className = 'brick'; // For CSS styling
            brickDiv.style.width = brick.width + 'px';
            brickDiv.style.height = brick.height + 'px';
            brickDiv.style.backgroundColor = brick.color || 'red';
            brickDiv.style.left = brick.x + 'px';
            brickDiv.style.top = brick.y + 'px';
            gameWindow.appendChild(brickDiv);
            brick.element = brickDiv;
        });

        // Hide menus
        pauseMenu.style.display = 'none';
        gameOverMenu.style.display = 'none';
        levelCompleteMenu.style.display = 'none';
        
        // Resume
        gameState.isPaused = false;
    }

    function createPaddle() {
        const paddleDiv = document.createElement('div');
        paddleDiv.id = 'paddle';
        paddleDiv.style.width = gameState.paddle.width + 'px';
        paddleDiv.style.height = gameState.paddle.height + 'px';
        paddleDiv.style.top = '0'; 
        paddleDiv.style.left = '0';
        gameWindow.appendChild(paddleDiv);
        gameState.paddle.element = paddleDiv;
    }

    function createBall() {
        const ballDiv = document.createElement('div');
        ballDiv.id = 'ball';
        ballDiv.style.width = gameState.ball.width + 'px';
        ballDiv.style.height = gameState.ball.height + 'px';
        ballDiv.style.top = '0';
        ballDiv.style.left = '0';
        gameWindow.appendChild(ballDiv);
        gameState.ball.element = ballDiv;
    }

    function resetBallPosition() {
        gameState.ball.x = 400 - gameState.ball.width / 2;
        gameState.ball.y = 540;
        // Increase speed slightly per level
        const speedMult = 1 + (gameState.level - 1) * 0.1;
        gameState.ball.dx = gameState.startSpeedX * speedMult; 
        gameState.ball.dy = gameState.startSpeedY * speedMult;
    }
    
    // --- KEYBOARD ---
    document.addEventListener('keydown', e => { 
        if(e.code === 'Escape') {
            togglePause();
        }
        if(e.code === 'Space' && gameState.gameOver) {
            resetGame();
        }
        if(gameState.keys.hasOwnProperty(e.code)) gameState.keys[e.code] = true; 
    });
    
    document.addEventListener('keyup', e => { 
        if(gameState.keys.hasOwnProperty(e.code)) gameState.keys[e.code] = false; 
    });
    
    function togglePause() {
        if(gameState.gameOver) return;
        gameState.isPaused = !gameState.isPaused;
        pauseMenu.style.display = gameState.isPaused ? 'block' : 'none';
    }

    function resetGame() {
        document.location.reload(); 
        // Reload is fine, but for "Next Level" we need dynamic reset.
        // For Game Over, reload is safest to clear all state.
    }

    // --- BUTTONS ---
    btnContinue.addEventListener('click', () => togglePause());
    btnRestart.addEventListener('click', () => resetGame());
    if(btnRestartGameOver) btnRestartGameOver.addEventListener('click', () => resetGame());
    
    if(btnNextLevel) {
        btnNextLevel.addEventListener('click', () => {
             startGameLevel(gameState.level + 1);
        });
    }


    // --- DRAW ---
    function draw() {
        const paddle = gameState.paddle;
        const ball = gameState.ball;

        if(paddle.element) paddle.element.style.transform = `translate3d(${paddle.x}px, ${paddle.y}px, 0)`;
        if(ball.element) ball.element.style.transform = `translate3d(${ball.x}px, ${ball.y}px, 0)`;

        if(scoreElement) scoreElement.innerText = gameState.score;
        if(livesElement) livesElement.innerText = gameState.lives;
        if(levelElement) levelElement.innerText = gameState.level;
        
        const minutes = Math.floor(gameState.elapsedTime / 60).toString().padStart(2, '0');
        const seconds = Math.floor(gameState.elapsedTime % 60).toString().padStart(2, '0');
        if(timerElement) timerElement.innerText = `${minutes}:${seconds}`;
    }

    let lastTime = Date.now();
    function gameLoop(){
        const now = Date.now();
        const dt = (now - lastTime) / 1000;
        lastTime = now;

        if (gameState.gameOver) {
            gameOverMenu.style.display = 'block';
            return; // Loop stops visually, but we might want to keep rendering particles? Nah.
        }

        // Logic
        if(!gameState.isPaused) {
             // If level completed check (handled in update.js or here?)
             // Let's do it in update() -> update checks bricks count.
             // If bricks empty, show Level Complete Menu.
             
             // Check win condition here to avoid checking every frame deep in physics
             if(gameState.bricks.length === 0 && !document.getElementById('level-complete-menu').style.display.includes('block')) {
                 // Level Complete!
                 gameState.isPaused = true;
                 levelCompleteMenu.style.display = 'block';
                 audioManager.playTone(800, 'sine', 0.5); // Win sound roughly
             } else {
                 update();
                 updateParticles();
                 
                 // Timer
                 gameState.timerAccumulator += dt;
                 gameState.elapsedTime = gameState.timerAccumulator;
             }
        }

        draw();
        requestAnimationFrame(gameLoop)
    }

    // Start
    init();