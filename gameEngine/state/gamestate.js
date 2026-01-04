export const gameState ={
    // l'état global de notre jeu
    score:0,
    lives:3,
    running:false,   // pour la pause 
    isPaused: false, // Menu pause active
    gameOver: false,
    startTime: null,
    
    keys: {
        ArrowLeft: false,
        ArrowRight: false
    },
    //Dimension de la zone de jeu
    board: {
        width: 800,
        height: 600
    },

    // la raquette 
    paddle: {
        width: 100,
        height: 20,
        x: 350,       // Position horizontale (variable)
        y: 550,       // Position verticale (fixe en général)
        speed: 8,     // Vitesse de déplacement
        element: null // Lien vers la DIV
    },

  
    // La Balle
    ball: {
        x: 400,
        y: 540,       // Juste au dessus de la raquette
        width: 20,    // Diamètre (c'est un carré pour le moteur physique)
        height: 20,
        dx: 4,        // Vitesse X
        dy: -4,       // Vitesse Y
        element: null
    },

    // les bricks
    bricks: [],
    
    // Niveaux et Effets
    level: 1,
    startSpeedX: 4,
    startSpeedY: -4,
    
    particles: [],
    
    // Accumulateur de temps pour le timer précis
    timerAccumulator: 0
}