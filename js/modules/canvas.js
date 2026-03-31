// js/modules/canvas.js

import {
    canvas,
    ctx,
    setCanvas,
    setCtx,
    image,
    imageLoaded,
    translateX,
    translateY,
    scale
} from './state.js';

export function initCanvas() {
    const c = document.getElementById("imgCanvas");
    const context = c.getContext("2d");

    // Set immediately (no async imports)
    setCanvas(c);
    setCtx(context);

    // ❌ IMPORTANT: Do NOT call resizeCanvas() yet
    // The canvas should remain blank until an image loads

    // Only resize after image exists
    window.addEventListener("resize", () => {
        if (imageLoaded) resizeCanvas();
    });
}

export function resizeCanvas() {
    if (!imageLoaded) return; // ✅ Prevent crash

    const container = document.getElementById("canvasContainer");
    canvas.width  = container.clientWidth;
    canvas.height = container.clientHeight;

    draw();
}

export function draw() {
    if (!imageLoaded) return; // ✅ Prevent crash

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(translateX, translateY);
    ctx.scale(scale, scale);
    ctx.drawImage(image, 0, 0);
    ctx.restore();
}