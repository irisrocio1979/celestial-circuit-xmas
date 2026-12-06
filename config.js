// config.js
window.CelestialApp = window.CelestialApp || {};

window.CelestialApp.config = {
    colors: {
        bgDeep: '#020813',
        bgEdge: '#000000',
        trace: '#0a2540',
        electric: '#00f3ff',
        ice: '#70e1f5',
        white: '#ffffff'
    },
    // Duración de cada escena en milisegundos antes de mutar
    sceneDuration: 12000,
    // Configuración de partículas binarias
    particles: {
        count: 1500,
        gravity: 0.02,
        friction: 0.92,
        morphSpeed: 0.05,
        explosionForce: 25
    },
    // Escenas activas (se cargan desde /scenes/)
    activeScenes: ['star', 'tree', 'snowflake']
};

// Registro global de escenas
window.CelestialScenes = window.CelestialScenes || [];