export let canvas = null;
export let ctx = null;

export let image = new Image();
export let imageLoaded = false;

export let scale = 1;
export const minScale = 0.2;
export const maxScale = 5.0;

export let translateX = 0;
export let translateY = 0;

export let isPanning = false;
export let panStart = { x: 0, y: 0 };

export let labels = [];

export let clickX = 0;
export let clickY = 0;

export function setCanvas(c) { canvas = c; }
export function setCtx(context) { ctx = context; }

export let appendMode = false;