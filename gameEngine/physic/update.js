import { gameState } from "../state/gamestate.js";

export function update() {
    const paddle = gameState.paddle;
    const ball = gameState.ball;
    const bricks = gameState.bricks;
    console.log(bricks)

    // A. Mouvement du Paddle
    if (gameState.keys.ArrowLeft && paddle.x > 0) {
        paddle.x -= paddle.speed;
    }
    if (gameState.keys.ArrowRight && paddle.x < gameState.board.width - paddle.width) {
        paddle.x += paddle.speed;
    }

    // B. Mouvement de la Balle
    ball.x += ball.dx;
    ball.y += ball.dy;

    // C. Collisions Balle vs Murs (Rebond simple)
    // Droite ou Gauche
    if (ball.x + (ball.width) > gameState.board.width || ball.x < 0) {
        ball.dx *= -1; // Inverse la direction horizontale
    }
    // Haut
    if (ball.y < 0) {
        ball.dy *= -1; // Inverse la direction verticale
    }
    // Bas (Game Over temporaire : on rebondit juste pour tester)
    if (ball.y + (ball.height) > gameState.board.height) {
        ball.dy *= -1; 
        console.log("Vie perdue !"); 
    }
    
    // D. Collision Balle vs Paddle ici
    if(ball.x + ball.width > paddle.x && ball.x < paddle.x + paddle.width && ball.y + ball.height > paddle.y){
        ball.dy *= -1;
    }

    //E. Collision Balle vs Brique ici
    //E. Collision Balle vs Brique ici
    gameState.bricks = bricks.filter(brick => {
        // au cas où il y a rebond sur la brique
        if(ball.x + ball.width > brick.x && ball.x < brick.x + brick.width && ball.y + ball.height > brick.y  && ball.y < brick.y + brick.height){
            ball.dy *= -1; // Inverse la direction verticale
            // si la brick est touchée
            const brickDiv = document.querySelector(`#brick-${brick.id}`);
            if(brickDiv) brickDiv.remove();

            return false; // On supprime
        }
        return true; // On garde
    });
}
