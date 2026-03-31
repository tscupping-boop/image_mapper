/******************************************************
 * img_meta_web — Modular Entry Point (app.js)
 ******************************************************/

import { initCanvas }           from './modules/canvas.js';
import { initImageLoader }      from './modules/imageloader.js';
import { initLabels, initAppendModeButton } from './modules/labels.js';
import { initZoomPan }          from './modules/zoompan.js';
import { initMetadata }         from './modules/metadata.js';
import { initSearch }           from './modules/search.js';

window.addEventListener("DOMContentLoaded", () => {

    console.log("✅ img_meta_web initializing…");

    initCanvas();
    initImageLoader();
    initAppendModeButton();   // ✅ YOU WERE MISSING THIS
    initLabels();
    initZoomPan();
    initMetadata();
    initSearch();

    console.log("✅ img_meta_web ready.");
});
