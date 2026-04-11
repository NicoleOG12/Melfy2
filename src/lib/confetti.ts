import confetti from 'canvas-confetti';

export const triggerConfetti = () => {
    const end = Date.now() + 2 * 1000;
    const colors = ['#FFD166', '#FFB6C1', '#4A2014']; // Mellow Yellow, Sweet Pink, Cosy Brown

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
};
