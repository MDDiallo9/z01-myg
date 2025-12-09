const player = document.querySelector('#player');
const gameWindow = document.querySelector("main")

console.log(player.getBoundingClientRect());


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