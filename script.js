    import { gameState } from "./gameEngine/state/gamestate.js";
    import { initBricks } from "./gameEngine/bricks/initBricks.js";
    import { update } from "./gameEngine/physic/update.js";


    const player = document.querySelector('#player');
    const gameWindow = document.querySelector("main");
    const scoreElement = document.querySelector('#score');
    const livesElement = document.querySelector('#lives');

    console.log(player.getBoundingClientRect());


    function init() {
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
    let keydown = document.addEventListener('keydown', e => { if(gameState.keys.hasOwnProperty(e.code)) gameState.keys[e.code] = true; });
    let keyup = document.addEventListener('keyup', e => { if(gameState.keys.hasOwnProperty(e.code)) gameState.keys[e.code] = false; });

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
}
    function gameLoop(){
        update();
        draw();
        requestAnimationFrame(gameLoop)
    }



    // Démarrage
    init();