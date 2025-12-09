import { gameState } from "./gameEngine/state/gamestate";


const player = document.querySelector('#player');
const gameWindow = document.querySelector("main")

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

    // Créer la Balle
    const ballDiv = document.createElement('div');
    ballDiv.style.position = 'absolute';
    ballDiv.style.width = (gameState.ball.radius * 2) + 'px';
    ballDiv.style.height = (gameState.ball.radius * 2) + 'px';
    ballDiv.style.backgroundColor = 'white';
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

function gameLoop(){
    let posX = parseFloat(player.style.left) || 0;
    console.log("object");
    player.style.left = `${posX + 10}px`
    requestAnimationFrame(gameLoop)
}

gameLoop()