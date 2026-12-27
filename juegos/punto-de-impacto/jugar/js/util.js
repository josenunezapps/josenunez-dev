import * as T from 'three';
export function lienzoTex(n, f, color) { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; if (color) t.colorSpace = T.SRGBColorSpace; return t; }
export const $ = s => document.querySelector(s);
