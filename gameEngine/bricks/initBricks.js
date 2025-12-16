import { gameState } from "../state/gamestate.js";

export function initBricks(){
    const rows = 5;
    const cols = 10;
    const brickPadding = 10;    
    const brickOffsetTop = 30;
    const brickOffsetLeft = 30;

    //dimension d'une brick
    const brickWidth = 70;
    const brickHeight = 20;

    // on vide le tableau des bricks
    gameState.bricks=[];

    for (let c =0; c < cols; c++){
        for (let r =0; r< rows; r ++){
            const brickX = c * (brickWidth + brickPadding) + brickOffsetLeft;
            const brickY = r * (brickHeight + brickPadding) + brickOffsetTop;
            gameState.bricks.push({
                id: r * cols + c, // ID Unique : row * nombre_de_colonne + col
                x: brickX,
                y: brickY,
                width: brickWidth,
                height: brickHeight,
                status: 1,      // 1 = active, 0 = détruite
                element: null   // On créera la DIV juste après
            });
        }
    }
}
