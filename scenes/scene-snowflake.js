window.CelestialScenes.push({
    name: 'snowflake',
    getPoints: function () {
        const points = [];
        const numPoints = 1000;
        const branches = 6;

        for (let i = 0; i < numPoints; i++) {
            const branch = Math.floor(Math.random() * branches);
            const angle = (branch / branches) * Math.PI * 2;
            const dist = Math.random(); // 0 a 1

            // Forma de copo de nieve (6 brazos con ramificaciones)
            let x = Math.cos(angle) * dist;
            let y = Math.sin(angle) * dist;

            // Añadir ramificaciones laterales
            if (dist > 0.3 && dist < 0.7 && Math.random() > 0.5) {
                const sideAngle = angle + (Math.PI / 4) * (Math.random() > 0.5 ? 1 : -1);
                x += Math.cos(sideAngle) * 0.15;
                y += Math.sin(sideAngle) * 0.15;
            }

            points.push({ x: x * 0.9, y: y * 0.9 });
        }
        return points;
    }
});