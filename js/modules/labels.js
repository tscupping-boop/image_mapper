// js/modules/labels.js

import * as State from './state.js';
import { draw } from './canvas.js';

/******************************************************
 * APPEND MODE BUTTON
 ******************************************************/
export function initAppendModeButton() {
    const btn = document.getElementById("appendModeBtn");

    btn.addEventListener("click", () => {
        State.appendMode = !State.appendMode;
        btn.textContent = State.appendMode ? "Append Mode ON" : "Append Metadata";
    });
}

/******************************************************
 * LABEL ENTRY + CLICK HANDLING
 ******************************************************/
export function initLabels() {
    const dialog = document.getElementById("labelDialog");
    const input  = document.getElementById("labelInput");

    // ENTER / ESCAPE inside dialog
    input.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            const t = input.value.trim();
            if (t.length > 0) {
                State.labels.push({
                    text: t,
                    x: State.clickX,
                    y: State.clickY
                });
                draw();
            }
            hideDialog();
        }

        if (e.key === "Escape") {
            hideDialog();
        }
    });

    // Click outside dialog to close
    dialog.addEventListener("mousedown", e => {
        if (e.target === dialog) hideDialog();
    });

    /******************************************************
     * CLICK ON CANVAS TO PLACE LABEL
     ******************************************************/
    document.getElementById("imgCanvas").addEventListener("click", e => {

        // ✅ Required conditions
        if (!State.imageLoaded) return;
        if (!State.appendMode) return;
        if (State.isPanning) return;

        const rect = State.canvas.getBoundingClientRect();

        State.clickX = (e.clientX - rect.left - State.translateX) / State.scale;
        State.clickY = (e.clientY - rect.top  - State.translateY) / State.scale;

        showDialog();
    });
}

/******************************************************
 * DIALOG SHOW / HIDE
 ******************************************************/
export function showDialog() {
    document.getElementById("labelDialog").classList.remove("hidden");
    const input = document.getElementById("labelInput");
    input.value = "";
    input.focus();
}

export function hideDialog() {
    document.getElementById("labelDialog").classList.add("hidden");
}