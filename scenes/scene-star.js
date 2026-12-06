window.CelestialScenes.push({
    name: 'star',
    getPoints: function () {
        const points = [];
        const numPoints = 1000;
        const spikes = 8;
        const outerRadius = 0.8;
        const innerRadius = 0.3;

        for (let i = 0; i < numPoints; i++) {
            // Distribución en forma de estrella de 8 puntas
            const angle = (i / numPoints) * Math.PI * 2;
            const r = (i % 2 === 0) ? outerRadius : innerRadius;
            // Añadir algo de ruido para que no sea perfecto
            const noise = (Math.random() - 0.5) * 0.1;

            points.push({
                x: Math.cos(angle) * (r + noise),
                y: Math.sin(angle) * (r + noise)
            });
        }
        return points;
    }
});