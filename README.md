# Circuito Celestial Navideño

Aplicación web interactiva, inmersiva y **100% portable** diseñada para proyección en pantalla completa (16:9). No requiere servidor, build tools ni dependencias externas.

![Status](https://img.shields.io/badge/status-stable-00f3ff)
![License](https://img.shields.io/badge/license-MIT-70e1f5)
![No Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)

## Características

- **Estética Circuito Celestial**: Paleta azul medianoche, cian eléctrico y azul hielo.
- **Parallax Multicapa**: Fondo PCB procedural, atmósfera binaria y núcleo de partículas.
- **Morphing entre Escenas**: Estrella → Árbol → Copo de Nieve con interpolación suave.
- **Controles Invisibles** para operador de proyector.
- **Interacción con Mouse**: Estela de datos y repulsión de partículas.
- **0 Dependencias**: HTML5 Canvas 2D puro, ejecutable con doble clic.

## Ejecución Rápida

### Local (doble clic)
```bash
# Clona el repositorio
git clone https://github.com/TU_USUARIO/celestial-circuit.git
cd celestial-circuit

# Abre index.html en tu navegador
# Linux/Mac:
open index.html
# Windows:
start index.html
```

## Controles

| Tecla / Acción | Función |
| :--- | :--- |
| `1` - `3` | Forzar transición a escena específica |
| `Espacio` | Explosión de datos (dispersión y re-agrupación) |
| `H` | Mostrar/ocultar panel de control |
| `Mouse Move` | Estela binaria + aceleración de partículas |
| Inactividad `3s` | Oculta el cursor para proyección limpia |


### Panel de Control (H)
* Pausar / Reanudar la animación.

* Ajustar velocidad (0.1x a 3x).

* Mensaje en vivo: escribe y presiona Enter para mostrarlo en pantalla.

## Arquitectura Modular (CORS-Safe)
El proyecto usa inyección global vía window.CelestialScenes en lugar de import/export, permitiendo ejecución local sin errores CORS:

```
config.js       → Configuración global
scenes/*.js     → Módulos independientes de escenas
engine.js       → Motor gráfico y física
index.html      → Orquesta la carga secuencial
```
## Añadir Nueva Escena
Crea scenes/scene-mi-escena.js:

```
window.CelestialScenes.push({
    name: 'mi-escena',
    getPoints: function() {
        const points = [];
        // ... generar puntos {x, y} normalizados (-1 a 1)
        return points;
    }
});
```
Luego añade <script src="scenes/scene-mi-escena.js"></script> en index.html antes de engine.js.

## Personalización
Edita config.js para ajustar:

* Colores de la paleta.

* Duración de cada escena (sceneDuration).

* Cantidad de partículas (particles.count).

* Física (gravedad, fricción, velocidad de morphing).

## Despliegue (Build & Deploy)

Este proyecto está desarrollado con tecnologías web nativas y no requiere procesos de compilación (*zero-build*). Para desplegarlo en un repositorio de GitHub y habilitar su alojamiento estático, ejecute los siguientes comandos:

```bash
git init
git add .
git commit -m "feat: initial implementation of celestial circuit xmas"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/celestial-circuit-xmas.git
git push -u origin main
```