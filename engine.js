(function () {
    const canvas = document.getElementById('celestialCanvas');
    const ctx = canvas.getContext('2d', { alpha: false });

    let width, height;
    let particles = [];
    let currentSceneIndex = 0;
    let sceneTimer = 0;
    let isPaused = false;
    let speedMultiplier = 1;
    let mouse = { x: width / 2, y: height / 2, active: false };
    let idleTimer;
    let currentTargetPoints = [];
    let customMessage = "";

    // Configuración
    const cfg = window.CelestialApp.config;
    const scenes = window.CelestialScenes;

    // --- Inicialización ---
    function init() {
        resize();
        window.addEventListener('resize', resize);

        generatePCBBackground();


        createParticles();


        loadScene(0);

        // Eventos
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('keydown', handleKeyDown);

        // Panel de control
        document.getElementById('btnPause').addEventListener('click', () => isPaused = !isPaused);
        document.getElementById('speedControl').addEventListener('input', (e) => speedMultiplier = parseFloat(e.target.value));
        document.getElementById('customMessage').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') customMessage = e.target.value.toUpperCase();
        });

        // Bucle de animación
        requestAnimationFrame(animate);

        // Timer de inactividad para ocultar cursor
        resetIdleTimer();
    }

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    // --- Sistema de Partículas y Física ---
    function createParticles() {
        particles = [];
        const count = cfg.particles.count;
        for (let i = 0; i < count; i++) {
            particles.push({
                x: (Math.random() - 0.5) * width,
                y: (Math.random() - 0.5) * height,
                vx: (Math.random() - 0.5) * 5,
                vy: (Math.random() - 0.5) * 5,
                targetX: 0,
                targetY: 0,
                char: Math.random() > 0.5 ? '1' : '0',
                size: Math.random() * 8 + 4,
                alpha: Math.random() * 0.5 + 0.5
            });
        }
    }

    function loadScene(index) {
        currentSceneIndex = index % scenes.length;
        const scene = scenes[currentSceneIndex];
        const rawPoints = scene.getPoints();

        for (let i = 0; i < particles.length; i++) {
            const pt = rawPoints[i % rawPoints.length];

            const scale = Math.min(width, height) * 0.4;
            particles[i].targetX = pt.x * scale;
            particles[i].targetY = pt.y * scale;
        }
        sceneTimer = 0;
    }

    // --- Renderizado de Fondo PCB ---
    let pcbLines = [];
    function generatePCBBackground() {
        pcbLines = [];
        for (let i = 0; i < 40; i++) {
            const isHorizontal = Math.random() > 0.5;
            const x = Math.random() * width;
            const y = Math.random() * height;
            const length = Math.random() * 300 + 100;
            const thickness = Math.random() * 2 + 1;

            pcbLines.push({ x, y, isHorizontal, length, thickness, angle: Math.random() > 0.5 ? 0 : Math.PI / 2 });
        }
    }

    function drawPCBBackground() {
        ctx.lineWidth = 1;
        ctx.strokeStyle = cfg.colors.trace;
        ctx.globalAlpha = 0.4;

        pcbLines.forEach(line => {
            ctx.beginPath();
            ctx.moveTo(line.x, line.y);
            if (line.angle === 0) {
                ctx.lineTo(line.x + line.length, line.y);
            } else {
                ctx.lineTo(line.x, line.y + line.length);
            }
            ctx.stroke();

            // Nodo final
            ctx.beginPath();
            ctx.arc(line.angle === 0 ? line.x + line.length : line.x,
                line.angle === 0 ? line.y : line.y + line.length,
                3, 0, Math.PI * 2);
            ctx.fillStyle = cfg.colors.trace;
            ctx.fill();
        });
        ctx.globalAlpha = 1;
    }

    // --- Bucle Principal ---
    function animate(timestamp) {
        if (isPaused) {
            requestAnimationFrame(animate);
            return;
        }

        const gradient = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height));
        gradient.addColorStop(0, cfg.colors.bgDeep);
        gradient.addColorStop(1, cfg.colors.bgEdge);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        drawPCBBackground();

        sceneTimer += 16 * speedMultiplier;
        if (sceneTimer > cfg.sceneDuration) {
            loadScene(currentSceneIndex + 1);
        }

        ctx.globalCompositeOperation = 'lighter';

        particles.forEach(p => {
            // Física de atracción al objetivo (Morphing)
            const dx = p.targetX - p.x;
            const dy = p.targetY - p.y;

            p.vx += dx * cfg.particles.morphSpeed * speedMultiplier;
            p.vy += dy * cfg.particles.morphSpeed * speedMultiplier;

            // Fricción
            p.vx *= cfg.particles.friction;
            p.vy *= cfg.particles.friction;

            // Interacción con el mouse (repulsión sutil)
            if (mouse.active) {
                const mdx = p.x - mouse.x;
                const mdy = p.y - mouse.y;
                const dist = Math.sqrt(mdx * mdx + mdy * mdy);
                if (dist < 150) {
                    const force = (150 - dist) / 150;
                    p.vx += (mdx / dist) * force * 2;
                    p.vy += (mdy / dist) * force * 2;
                }
            }

            p.x += p.vx;
            p.y += p.vy;

            // Dibujar partícula (0 o 1)
            ctx.font = `${p.size}px 'Courier New', monospace`;
            ctx.fillStyle = p.char === '1' ? cfg.colors.electric : cfg.colors.ice;
            ctx.globalAlpha = p.alpha;
            ctx.fillText(p.char, p.x + width / 2, p.y + height / 2);
        });

        // Núcleo brillante central
        const coreGlow = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, 100);
        coreGlow.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        coreGlow.addColorStop(0.2, 'rgba(0, 243, 255, 0.4)');
        coreGlow.addColorStop(1, 'rgba(0, 243, 255, 0)');
        ctx.fillStyle = coreGlow;
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, 100, 0, Math.PI * 2);
        ctx.fill();

        // Mensaje personalizado
        if (customMessage) {
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = cfg.colors.white;
            ctx.font = 'bold 40px "Courier New", monospace';
            ctx.textAlign = 'center';
            ctx.fillText(customMessage, width / 2, height - 100);
        }

        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';

        requestAnimationFrame(animate);
    }

    // --- Controles e Interacción ---
    function handleMouseMove(e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
        resetIdleTimer();
    }

    function resetIdleTimer() {
        document.body.classList.remove('idle');
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => {
            document.body.classList.add('idle');
            mouse.active = false;
        }, 3000);
    }

    function handleKeyDown(e) {
        // Teclas 1-9 para forzar escena
        if (e.key >= '1' && e.key <= '9') {
            const index = parseInt(e.key) - 1;
            if (index < scenes.length) loadScene(index);
        }

        // Espacio para explosión
        if (e.key === ' ') {
            particles.forEach(p => {
                const angle = Math.random() * Math.PI * 2;
                const force = Math.random() * cfg.particles.explosionForce;
                p.vx += Math.cos(angle) * force;
                p.vy += Math.sin(angle) * force;
            });
        }

        // H para panel de control
        if (e.key.toLowerCase() === 'h') {
            document.getElementById('controlPanel').classList.toggle('hidden');
        }
    }

    // Iniciar
    window.onload = init;
})();