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
        gameState.lives--;
        // Optional: Reset ball position
        ball.x = 400;
        ball.y = 540;
        ball.dx = 4;
        ball.dy = -4;
        
        if (gameState.lives <= 0) {
             console.log("Game Over");
             // Handle Game Over (reload or stop)
             // document.location.reload(); 
        }
    }
    
    // D. Collision Balle vs Paddle
    if (ball.x < paddle.x + paddle.width &&
        ball.x + ball.width > paddle.x &&
        ball.y < paddle.y + paddle.height &&
        ball.y + ball.height > paddle.y) {
        
        // On repousse la balle vers le haut pour éviter le "collage"
        ball.y = paddle.y - ball.height;
        ball.dy = -Math.abs(ball.dy); // On force la remontée
    }

    // E. Collision Balle vs Brique
    for (let i = 0; i < bricks.length; i++) {
        const brick = bricks[i];
        
        if (ball.x < brick.x + brick.width &&
            ball.x + ball.width > brick.x &&
            ball.y < brick.y + brick.height &&
            ball.y + ball.height > brick.y) {
            
            // 1. Calcul des chevauchements pour savoir d'où on vient
            // (Centre à Centre)
            const ballCenterX = ball.x + ball.width / 2;
            const ballCenterY = ball.y + ball.height / 2;
            const brickCenterX = brick.x + brick.width / 2;
            const brickCenterY = brick.y + brick.height / 2;

            const overlapX = (ball.width + brick.width) / 2 - Math.abs(ballCenterX - brickCenterX);
            const overlapY = (ball.height + brick.height) / 2 - Math.abs(ballCenterY - brickCenterY);

            // 2. Résolution physique
            if (overlapX < overlapY) {
                // Choc Horizontal (Côtés)
                ball.dx *= -1;
                // Correction de position
                if (ballCenterX < brickCenterX) {
                    ball.x = brick.x - ball.width;
                } else {
                    ball.x = brick.x + brick.width;
                }
            } else {
                // Choc Vertical (Haut/Bas)
                ball.dy *= -1;
                // Correction de position
                if (ballCenterY < brickCenterY) {
                    ball.y = brick.y - ball.height;
                } else {
                    ball.y = brick.y + brick.height;
                }
            }

            // 3. Destruction Brique
            const brickDiv = document.querySelector(`#brick-${brick.id}`);
            if(brickDiv) brickDiv.remove();
            
            gameState.score++;
            
            // On retire la brique du tableau
            bricks.splice(i, 1);
            
            // On sort de la boucle pour ne traiter qu'une brique par frame (évite les bugs bizarres)
            break; 
        }
    }
}

