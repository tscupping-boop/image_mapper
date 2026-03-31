import { image, imageLoaded } from './state.js';
import { resizeCanvas, draw } from './canvas.js';
import { resetView } from './zoompan.js';

export function initImageLoader() {
    document.getElementById("imageLoader").addEventListener("change", e => {
        const file = e.target.files[0];
        if (!file) return;

        const url = URL.createObjectURL(file);

        image.onload = () => {
            import('./state.js').then(s => {
                s.imageLoaded = true;
            });

            resizeCanvas(); // ✅ safe now
            resetView();
            draw();
        };

        image.src = url;
    });
}