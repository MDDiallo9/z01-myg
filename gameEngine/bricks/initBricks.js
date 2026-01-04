import { gameState } from "../state/gamestate.js";

export function initBricks(level = 1) {
    // Reset bricks
    gameState.bricks = [];
    
    const brickPadding = 10;
    const brickOffsetTop = 50; // Increased top margin for HUD
    const brickOffsetLeft = 35;
    
    const brickWidth = 70;
    const brickHeight = 20;

    let patterns = [];

    // LEVEL 1: Standard Grid
    if (level === 1) {
        const rows = 4;
        const cols = 9;
        for (let c = 0; c < cols; c++) {
            for (let r = 0; r < rows; r++) {
                patterns.push({ r, c, color: getRowColor(r) });
            }
        }
    }
    // LEVEL 2: Checkerboard / Pyramids
    else if (level === 2) {
        const rows = 6;
        const cols = 9;
        for (let c = 0; c < cols; c++) {
            for (let r = 0; r < rows; r++) {
                if ((c + r) % 2 === 0) {
                     patterns.push({ r, c, color: getRowColor(r) });
                }
            }
        }
    }
    // LEVEL 3: Fortress (Stronger blocks notionally, visually sparse but hard)
    else {
        const rows = 8;
        const cols = 9;
        for (let c = 0; c < cols; c++) {
            for (let r = 0; r < rows; r++) {
                // Borders
                if (r === 0 || r === rows - 1 || c === 0 || c === cols - 1) {
                     patterns.push({ r, c, color: 'rgb(255, 0, 255)' }); // Magent Walls
                }
                // Center
                else if (r > 2 && r < rows - 2 && c > 2 && c < cols - 2) {
                     patterns.push({ r, c, color: 'rgb(0, 255, 255)' }); // Cyan Core
                }
            }
        }
    }

    // Build the objects
    patterns.forEach((p, index) => {
        const brickX = p.c * (brickWidth + brickPadding) + brickOffsetLeft;
        const brickY = p.r * (brickHeight + brickPadding) + brickOffsetTop;
        gameState.bricks.push({
            id: index,
            x: brickX,
            y: brickY,
            width: brickWidth,
            height: brickHeight,
            color: p.color,
            status: 1,
            element: null
        });
    });
}

function getRowColor(row) {
    const colors = [
        '#FF0000', // Red
        '#FF7F00', // Orange
        '#FFFF00', // Yellow
        '#00FF00', // Green
        '#0000FF', // Blue
        '#4B0082'  // Indigo
    ];
    return colors[row % colors.length];
}
