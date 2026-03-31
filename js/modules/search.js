import { labels, translateX, translateY, scale } from './state.js';
import { draw } from './canvas.js';

let highlight = null;

export function initSearch() {

    // hijack CTRL+F
    window.addEventListener("keydown", e => {
        if (e.ctrlKey && e.key === "f") {
            e.preventDefault();
            document.getElementById("searchBox").focus();
        }
    });

    document.getElementById("searchBtn").addEventListener("click", doSearch);

    document.getElementById("searchBox").addEventListener("keydown", e => {
        if (e.key === "Enter") doSearch();
    });
}

function doSearch() {
    const q = document.getElementById("searchBox").value.trim().toLowerCase();
    if (!q) return;

    const hit = labels.find(l => l.text.toLowerCase().includes(q));
    if (!hit) return alert("No matching label.");

    centerOn(hit.x, hit.y);
    highlightPoint(hit.x, hit.y);
}

function centerOn(x, y) {
    import('./state.js').then(s => {
        s.scale = 2;
        s.translateX = s.canvas.width / 2 - x * s.scale;
        s.translateY = s.canvas.height / 2 - y * s.scale;
        draw();
    });
}

function highlightPoint(x, y) {
    removeHighlight();

    import('./state.js').then(s => {
        const sx = s.translateX + x * s.scale;
        const sy = s.translateY + y * s.scale;

        highlight = document.createElement("div");
        highlight.className = "highlight-marker";
        highlight.style.left = `${sx}px`;
        highlight.style.top = `${sy}px`;

        document.body.appendChild(highlight);

        setTimeout(removeHighlight, 3000);
    });
}

function removeHighlight() {
    if (highlight) {
        highlight.remove();
        highlight = null;
    }
}