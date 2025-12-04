const player = document.querySelector('#player');
const gameWindow = document.querySelector("main")

console.log(player.getBoundingClientRect());

function gameLoop(){
    let posX = parseFloat(player.style.left) || 0;
    console.log("object");
    player.style.left = `${posX + 10}px`
    requestAnimationFrame(gameLoop)
}

gameLoop()