    import { gameState } from "./gameEngine/state/gamestate.js";
    import { initBricks } from "./gameEngine/bricks/initBricks.js";
    import { update } from "./gameEngine/physic/update.js";


    const player = document.querySelector('#player');
    const gameWindow = document.querySelector("main");
    const scoreElement = document.querySelector('#score');
    const livesElement = document.querySelector('#lives');
    const timerElement = document.querySelector('#timer');
    const pauseMenu = document.querySelector('#pause-menu');
    const btnContinue = document.querySelector('#btn-continue');
    const btnRestart = document.querySelector('#btn-restart');

    const gameOverMenu = document.querySelector('#game-over-menu');
    const btnRestartGameOver = document.querySelector('#btn-restart-gameover');

    console.log(player.getBoundingClientRect());


    function init() {
        // Init Game State
        gameState.running = true;
        gameState.startTime = Date.now();
        gameState.elapsedTime = 0;
        
        // Créer le Paddle
        const paddleDiv = document.createElement('div');
        paddleDiv.style.position = 'absolute';
        paddleDiv.style.width = gameState.paddle.width + 'px';
        paddleDiv.style.height = gameState.paddle.height + 'px';
        paddleDiv.style.backgroundColor = 'lime';
        paddleDiv.style.top = '0'; 
        paddleDiv.style.left = '0';
        paddleDiv.style.willChange = 'transform'; // Optimisation
        gameWindow.appendChild(paddleDiv);
        gameState.paddle.element = paddleDiv; // On lie la div à l'objet JS

        // Créer les briques
        initBricks();
        gameState.bricks.forEach(brick => {
            const brickDiv = document.createElement('div');
            brickDiv.id = `brick-${brick.id}`;
            brickDiv.style.position = 'absolute';
            brickDiv.style.width = brick.width + 'px';
            brickDiv.style.height = brick.height + 'px';
            brickDiv.style.backgroundColor = 'red'; // ou une couleur par défaut
            brickDiv.style.left = brick.x + 'px';
            brickDiv.style.top = brick.y + 'px';
            gameWindow.appendChild(brickDiv);
            brick.element = brickDiv;
        });

        // Créer la Balle
        const ballDiv = document.createElement('div');
        ballDiv.id = 'ball';
        ballDiv.style.position = 'absolute';
        ballDiv.style.width = gameState.ball.width + 'px';
        ballDiv.style.height = gameState.ball.height + 'px';
        ballDiv.style.borderRadius = '50%';
        ballDiv.style.top = '0';
        ballDiv.style.left = '0';
        ballDiv.style.willChange = 'transform'; // Optimisation
        gameWindow.appendChild(ballDiv);
        gameState.ball.element = ballDiv;

        // Lancer la boucle
        requestAnimationFrame(gameLoop);
    }

    // --- GESTION CLAVIER ---
    let keydown = document.addEventListener('keydown', e => { 
        if(e.code === 'Escape') {
            togglePause();
        }
        if(gameState.keys.hasOwnProperty(e.code)) gameState.keys[e.code] = true; 
    });
    let keyup = document.addEventListener('keyup', e => { if(gameState.keys.hasOwnProperty(e.code)) gameState.keys[e.code] = false; });
    
    // --- GESTION PAUSE / RESTART ---
    function togglePause() {
        gameState.isPaused = !gameState.isPaused;
        if(gameState.isPaused) {
            pauseMenu.style.display = 'block';
        } else {
            pauseMenu.style.display = 'none';
        }
    }

    function resetGame() {
        // Reload is the simplest way to reset everything cleanly without bugs
        document.location.reload();
    }

    btnContinue.addEventListener('click', () => {
        togglePause();
    });

    btnRestart.addEventListener('click', () => {
        resetGame();
    });

    if(btnRestartGameOver) {
        btnRestartGameOver.addEventListener('click', () => {
            resetGame();
        });
    }

    // --- 3. DRAW (RENDU VISUEL) ---
function draw() {
    const paddle = gameState.paddle;
    const ball = gameState.ball;

    // On applique les coordonnées JS sur les DIV HTML
    paddle.element.style.transform = `translate3d(${paddle.x}px, ${paddle.y}px, 0)`;
    ball.element.style.transform = `translate3d(${ball.x}px, ${ball.y}px, 0)`;

    // Mise à jour du score et des vies
    if(scoreElement) scoreElement.innerText = gameState.score;
    if(livesElement) livesElement.innerText = gameState.lives;
    
    // Timer
    const minutes = Math.floor(gameState.elapsedTime / 60).toString().padStart(2, '0');
    const seconds = (gameState.elapsedTime % 60).toString().padStart(2, '0');
    if(timerElement) timerElement.innerText = `${minutes}:${seconds}`;
}

    let lastTime = Date.now();
    function gameLoop(){
        const now = Date.now();
        const dt = (now - lastTime) / 1000;
        lastTime = now;

        if (gameState.gameOver) {
            if(gameOverMenu) gameOverMenu.style.display = 'block';
            return; // Stop the loop
        }

        if(!gameState.isPaused) {
            update();
            // Simple timer increment (approximate is fine for game timer)
            // Or better: update only if second changes
            if (gameState.running) {
                 // Calculate elapsed based on start time won't work well with pause
                 // Better to accumulate dt
                 // Quick & dirty: increment a counter every second? no, use accumulation
            }
        }
        
        // Better timer logic:
        if (!gameState.isPaused) {
             // We can't use Date.now() - startTime because pause would count.
             // We need to accumulate time.
             // Since we don't have a delta time passed to update() yet, let's just use a simple rough timer or fix the main loop time.
             // Let's use a simple accumulator for now
             if (!gameState.timerAccumulator) gameState.timerAccumulator = 0;
             gameState.timerAccumulator += dt;
             gameState.elapsedTime = Math.floor(gameState.timerAccumulator);
        }

        draw();
        requestAnimationFrame(gameLoop)
    }

    // Démarrage
    init();