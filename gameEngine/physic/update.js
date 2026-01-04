import { gameState } from "../state/gamestate.js";
import { createParticles } from "../visuals/particles.js";
import { audioManager } from "../utils/audio.js";

export function update() {
    const paddle = gameState.paddle;
    const ball = gameState.ball;
    const bricks = gameState.bricks;

    // A. Paddle Movement
    if (gameState.keys.ArrowLeft && paddle.x > 0) {
        paddle.x -= paddle.speed;
    }
    if (gameState.keys.ArrowRight && paddle.x < gameState.board.width - paddle.width) {
        paddle.x += paddle.speed;
    }

    // B. Ball Movement
    ball.x += ball.dx;
    ball.y += ball.dy;

    // C. Wall Collisions
    // Sides
    if (ball.x + ball.width > gameState.board.width || ball.x < 0) {
        ball.dx *= -1;
        audioManager.playWallHit();
    }
    // Top
    if (ball.y < 0) {
        ball.dy *= -1;
        audioManager.playWallHit();
    }
    // Bottom (Lost Life)
    if (ball.y + ball.height > gameState.board.height) {
        audioManager.playLoss();
        gameState.lives--;
        
        if (gameState.lives <= 0) {
             gameState.gameOver = true;
        } else {
            // Reset ball position
            ball.x = 400 - ball.width/2;
            ball.y = 540;
            ball.dx = 4 * (Math.random() > 0.5 ? 1 : -1); // Random start direction
            ball.dy = -4; 
        }
    }
    
    // D. Paddle Collision
    if (ball.x < paddle.x + paddle.width &&
        ball.x + ball.width > paddle.x &&
        ball.y < paddle.y + paddle.height &&
        ball.y + ball.height > paddle.y) {
        
        // Prevent sticking
        ball.y = paddle.y - ball.height;
        ball.dy = -Math.abs(ball.dy); // Force up
        
        // Add "English" / Spin based on where it hit the paddle
        const hitPoint = (ball.x + ball.width/2) - (paddle.x + paddle.width/2);
        // Normalize hit point (-1 to 1)
        const normalizedHit = hitPoint / (paddle.width/2);
        
        // Adjust DX based on hit position
        ball.dx += normalizedHit * 2; 
        
        // Cap speed X
        if(ball.dx > 8) ball.dx = 8;
        if(ball.dx < -8) ball.dx = -8;

        audioManager.playPaddleHit();
        
        // Visual flare? (Small particles from paddle)
        // createParticles(ball.x + ball.width/2, ball.y + ball.height, '#0f0');
    }

    // E. Brick Collision
    for (let i = 0; i < bricks.length; i++) {
        const brick = bricks[i];
        
        if (ball.x < brick.x + brick.width &&
            ball.x + ball.width > brick.x &&
            ball.y < brick.y + brick.height &&
            ball.y + ball.height > brick.y) {
            
            // Physics Resolution
            const ballCenterX = ball.x + ball.width / 2;
            const ballCenterY = ball.y + ball.height / 2;
            const brickCenterX = brick.x + brick.width / 2;
            const brickCenterY = brick.y + brick.height / 2;

            const overlapX = (ball.width + brick.width) / 2 - Math.abs(ballCenterX - brickCenterX);
            const overlapY = (ball.height + brick.height) / 2 - Math.abs(ballCenterY - brickCenterY);

            if (overlapX < overlapY) {
                ball.dx *= -1;
                // Pos Correction
                if (ballCenterX < brickCenterX) ball.x = brick.x - ball.width;
                else ball.x = brick.x + brick.width;
            } else {
                ball.dy *= -1;
                // Pos Correction
                if (ballCenterY < brickCenterY) ball.y = brick.y - ball.height;
                else ball.y = brick.y + brick.height;
            }

            // Remove Brick
            if(brick.element) brick.element.remove();
            
            // Effects
            audioManager.playBrickHit();
            createParticles(brick.x + brick.width/2, brick.y + brick.height/2, brick.color || 'red');
            
            gameState.score += 10;
            
            bricks.splice(i, 1);
            break; 
        }
    }
}
