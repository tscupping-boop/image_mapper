import { canvas, image, imageLoaded, scale, translateX, translateY, panStart, isPanning } from './state.js';
import { draw } from './canvas.js';

export function initZoomPan() {

    // mouse wheel zoom
    canvas.addEventListener("wheel", e => {
        if (!imageLoaded) return;
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.25 : 0.8;
        zoomAt(e.offsetX, e.offsetY, factor);
    });

    // panning
    canvas.addEventListener("mousedown", e => {
        panStart.x = e.clientX - translateX;
        panStart.y = e.clientY - translateY;
        import('./state.js').then(s => s.isPanning = true);
    });

    canvas.addEventListener("mousemove", e => {
        import('./state.js').then(s => {
            if (!s.isPanning) return;
            s.translateX = e.clientX - panStart.x;
            s.translateY = e.clientY - panStart.y;
            draw();
        });
    });

    canvas.addEventListener("mouseup", () => import('./state.js').then(s => s.isPanning = false));
    canvas.addEventListener("mouseleave", () => import('./state.js').then(s => s.isPanning = false));

    // UI buttons
    document.getElementById("zoomInBtn").addEventListener("click", () => zoomAtCenter(1.25));
    document.getElementById("zoomOutBtn").addEventListener("click", () => zoomAtCenter(0.8));
    document.getElementById("resetZoomBtn").addEventListener("click", resetView);
}

function zoomAt(cx, cy, factor) {
    import('./state.js').then(s => {
        const old = s.scale;
        s.scale *= factor;

        s.translateX -= (cx - s.translateX) * (s.scale - old) / old;
        s.translateY -= (cy - s.translateY) * (s.scale - old) / old;

        draw();
    });
}

function zoomAtCenter(factor) {
    zoomAt(canvas.width / 2, canvas.height / 2, factor);
}

export function resetView() {
    import('./state.js').then(s => {
        if (!s.imageLoaded) return;
        s.scale = 1;
        s.translateX = (canvas.width - image.width) / 2;
        s.translateY = (canvas.height - image.height) / 2;
        draw();
    });
}