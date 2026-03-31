import { labels, image, imageLoaded } from './state.js';
import { draw } from './canvas.js';

export function initMetadata() {

    // Save metadata
    document.getElementById("saveMetaBtn").addEventListener("click", () => {
        if (!imageLoaded) return alert("Load an image first.");

        const meta = {
            imageName: image.src.split('/').pop() || "diagram",
            labels
        };

        const blob = new Blob([JSON.stringify(meta, null, 2)], { type: "application/json" });

        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = meta.imageName + ".meta.json";
        a.click();
    });

    // Load metadata
    document.getElementById("loadMetaBtn").addEventListener("click", () => {
        document.getElementById("loadMetaInput").click();
    });

    document.getElementById("loadMetaInput").addEventListener("change", e => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = ev => {
            try {
                const meta = JSON.parse(ev.target.result);
                labels.length = 0;
                meta.labels.forEach(l => labels.push(l));
                draw();
            } catch {
                alert("Invalid metadata format.");
            }
        };

        reader.readAsText(file);
    });
}