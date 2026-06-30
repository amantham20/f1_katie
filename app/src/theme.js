// theme.js — design tokens, theme, color + font + shadow helpers for PADDOCK (React Native)
import React from 'react';

// ── Color helpers ──────────────────────────────────────────────────────────
// lighten a hex color toward white by t (0..1) — keeps tinted text legible on dark
export function lightenHex(hex, t) {
  const h = String(hex).replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  r = Math.round(r + (255 - r) * t); g = Math.round(g + (255 - g) * t); b = Math.round(b + (255 - b) * t);
  return `rgb(${r},${g},${b})`;
}

// hex (#rrggbb) + alpha (0..1) -> rgba() string
export function hexA(hex, a) {
  const h = String(hex).replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

// night-race glow → an RN shadow style object that mimics track lights under the dark
export function glow(hex, blur = 22) {
  return {
    shadowColor: hex,
    shadowOpacity: 0.55,
    shadowRadius: blur * 0.7,
    shadowOffset: { width: 0, height: 0 },
    elevation: Math.max(2, Math.round(blur * 0.45)),
  };
}

// ── Fonts ────────────────────────────────────────────────────────────────
// Each Google font weight loads under its own face name; resolve (family, weight)
// → the nearest available loaded face.
const FONT_MAP = {
  sairacondensed: { 500: 'SairaCondensed_500Medium', 600: 'SairaCondensed_600SemiBold', 700: 'SairaCondensed_700Bold', 800: 'SairaCondensed_800ExtraBold' },
  oswald: { 500: 'Oswald_500Medium', 600: 'Oswald_600SemiBold', 700: 'Oswald_700Bold' },
  anton: { 400: 'Anton_400Regular' },
  hankengrotesk: { 400: 'HankenGrotesk_400Regular', 500: 'HankenGrotesk_500Medium', 600: 'HankenGrotesk_600SemiBold', 700: 'HankenGrotesk_700Bold' },
  ibmplexmono: { 400: 'IBMPlexMono_400Regular', 500: 'IBMPlexMono_500Medium', 600: 'IBMPlexMono_600SemiBold' },
};

function normFamily(f) {
  return String(f).toLowerCase().replace(/['"]/g, '').split(',')[0].trim().replace(/\s+/g, '');
}

// Resolve a font family string (e.g. "'Saira Condensed'") + weight to a loaded
// face name, picking the nearest available weight.
export function font(familyStr, weight = 400) {
  const key = normFamily(familyStr);
  const table = FONT_MAP[key] || FONT_MAP.hankengrotesk;
  const weights = Object.keys(table).map(Number);
  let best = weights[0];
  weights.forEach(w => { if (Math.abs(w - weight) < Math.abs(best - weight)) best = w; });
  return { fontFamily: table[best] };
}

// ── Theme ────────────────────────────────────────────────────────────────
// Derives all visual tokens from the active tweaks (style / accent / font).
export function makeTheme(t = {}) {
  const accent = t.accent || '#FF3B30';
  const style = t.style || 'crisp';
  const display = t.displayFont || "'Saira Condensed'";
  const base = {
    accent,
    brand: t.brand || 'PADDOCK',
    onAccent: '#fff',
    ink: '#F4F6FA',
    body: '#C2C8D2',
    muted: '#878E9B',
    faint: '#5B626F',
    dark: true,
    display,
    sans: "'Hanken Grotesk'",
    mono: "'IBM Plex Mono'",
  };
  const styles = {
    crisp: {
      page: '#0B0D12', surface: '#15181F',
      radius: 20, chip: 999,
      card: { shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 16, shadowOffset: { width: 0, height: 14 }, elevation: 8 },
      cardBorder: { borderWidth: 0.5, borderColor: 'rgba(255,255,255,0.06)' },
      hairline: 'rgba(255,255,255,0.08)',
      kickerMono: true, headlineUpper: false, kickerWeight: 600,
      panel: '#1E222B', glass: 'rgba(20,23,30,0.66)',
    },
    editorial: {
      page: '#08090C', surface: '#0F1115',
      radius: 4, chip: 4,
      card: {},
      cardBorder: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.13)' },
      hairline: 'rgba(255,255,255,0.14)',
      kickerMono: true, headlineUpper: false, kickerWeight: 700,
      panel: '#15181E', glass: 'rgba(10,11,15,0.74)',
    },
    telemetry: {
      page: '#0C0E12', surface: '#13161C',
      radius: 6, chip: 4,
      card: { shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 12, shadowOffset: { width: 0, height: 8 }, elevation: 6 },
      cardBorder: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)' },
      hairline: 'rgba(255,255,255,0.10)',
      kickerMono: true, headlineUpper: true, kickerWeight: 600,
      panel: '#1A1E26', glass: 'rgba(16,19,25,0.7)',
    },
  };
  return { ...base, ...styles[style], style };
}

export const ThemeCtx = React.createContext(makeTheme({}));
export const useTheme = () => React.useContext(ThemeCtx);

export const TWEAK_DEFAULTS = {
  style: 'crisp',
  homeLayout: 'feed',
  accent: '#FF3B30',
  displayFont: "'Saira Condensed'",
  brand: 'PADDOCK',
};
