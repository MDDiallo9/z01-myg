import { gameState } from "../state/gamestate.js";

export function createParticles(x, y, color) {
    // Limit total particles to avoid performance issues
    if (gameState.particles.length > 50) return;

    const particleCount = 8;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.backgroundColor = color;
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.boxShadow = `0 0 5px ${color}`;
        
        document.querySelector('main').appendChild(particle);

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2 + 1;

        gameState.particles.push({
            element: particle,
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1.0,
            decay: Math.random() * 0.03 + 0.02
        });
    }
}

export function updateParticles() {
    for (let i = gameState.particles.length - 1; i >= 0; i--) {
        const p = gameState.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;

        if (p.life <= 0) {
            p.element.remove();
            gameState.particles.splice(i, 1);
        } else {
            p.element.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
            p.element.style.opacity = p.life;
        }
    }
}
