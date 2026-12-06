window.CelestialScenes.push({
    name: 'tree',
    getPoints: function () {
        const points = [];
        const numPoints = 1000;

        for (let i = 0; i < numPoints; i++) {
            // Forma de árbol de Navidad (triángulo con niveles)
            const level = Math.random();
            const y = 0.8 - (level * 1.6); // De arriba a abajo
            const maxWidth = level * 0.8; // Más ancho abajo
            const x = (Math.random() - 0.5) * maxWidth;

            points.push({ x: x, y: y });
        }

        // Tronco
        for (let i = 0; i < 100; i++) {
            points.push({
                x: (Math.random() - 0.5) * 0.15,
                y: 0.8 + (Math.random() * 0.2)
            });
        }
        return points;
    }
});