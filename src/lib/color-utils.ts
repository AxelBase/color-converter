import { writable, derived } from 'svelte/store';

export type RGB = { r: number; g: number; b: number };
export type HSL = { h: number; s: number; l: number };

export const rgbStore = writable<RGB>({ r: 255, g: 0, b: 0 });
export const errorStore = writable<string>('');

/* ---------------- HEX UTILITIES ---------------- */

function componentToHex(c: number): string {
  return c.toString(16).padStart(2, '0');
}

export function rgbToHex({ r, g, b }: RGB): string {
  return `#${componentToHex(r)}${componentToHex(g)}${componentToHex(b)}`;
}

export function normalizeHex(hex: string): string | null {
  let value = hex.trim().replace('#', '');

  if (value.length === 3) {
    value = value
      .split('')
      .map((c) => c + c)
      .join('');
  }

  if (!/^[0-9a-fA-F]{6}$/.test(value)) return null;

  return `#${value.toLowerCase()}`;
}

export function hexToRgb(hex: string): RGB | null {
  const normalized = normalizeHex(hex);
  if (!normalized) return null;

  const bigint = parseInt(normalized.slice(1), 16);

  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255
  };
}

/* ---------------- RGB <-> HSL ---------------- */

export function rgbToHsl({ r, g, b }: RGB): HSL {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;

    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }

    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

export function hslToRgb({ h, s, l }: HSL): RGB {
  h /= 360;
  s /= 100;
  l /= 100;

  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;

    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;

    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return {
    r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, h) * 255),
    b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255)
  };
}

/* ---------------- VALIDATION ---------------- */

function isValidRgb({ r, g, b }: RGB): boolean {
  return [r, g, b].every((v) => Number.isInteger(v) && v >= 0 && v <= 255);
}

function isValidHsl({ h, s, l }: HSL): boolean {
  return (
    Number.isFinite(h) &&
    Number.isFinite(s) &&
    Number.isFinite(l) &&
    h >= 0 &&
    h <= 360 &&
    s >= 0 &&
    s <= 100 &&
    l >= 0 &&
    l <= 100
  );
}

/* ---------------- DERIVED STORES ---------------- */

export const hexStore = derived(rgbStore, rgbToHex);

export const hslStore = derived(rgbStore, rgbToHsl);

export const previewStore = derived(hexStore, (hex) => hex);

/* ---------------- STATE SETTERS ---------------- */

export function setFromHex(hex: string) {
  const rgb = hexToRgb(hex);

  if (!rgb) {
    errorStore.set('Invalid HEX value');
    return;
  }

  rgbStore.set(rgb);
  errorStore.set('');
}

export function setFromRgb(r: number, g: number, b: number) {
  const rgb = { r, g, b };

  if (!isValidRgb(rgb)) {
    errorStore.set('RGB values must be 0-255');
    return;
  }

  rgbStore.set(rgb);
  errorStore.set('');
}

export function setFromHsl(h: number, s: number, l: number) {
  const hsl = { h, s, l };

  if (!isValidHsl(hsl)) {
    errorStore.set('HSL values must be H:0-360 S/L:0-100');
    return;
  }

  rgbStore.set(hslToRgb(hsl));
  errorStore.set('');
}