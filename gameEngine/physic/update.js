import { gameState } from "../state/gamestate.js";

export function update() {
    const paddle = gameState.paddle;
    const ball = gameState.ball;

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
    
    // (Prochaine étape : Collision Balle vs Paddle ici)
}