/**
 * Untangled Design System — shared style primitives
 * Import anywhere: import { ds, card, pill } from '@/lib/ds';
 */

export const ds = {
  // Backgrounds
  bgDeep:    '#070816',
  bgBase:    '#0A0B1D',
  bgSurface: '#10122A',
  bgCard:    'rgba(12,12,28,0.88)',

  // Typography
  text:       'rgba(255,255,255,0.92)',
  textMuted:  'rgba(255,255,255,0.42)',
  textFaint:  'rgba(255,255,255,0.22)',
  textLabel:  'rgba(255,255,255,0.32)',

  // Accent / purple
  purple:     '#8C5AFF',
  purpleDim:  'rgba(140,90,255,0.55)',
  purpleGlow: 'rgba(110,70,255,0.12)',

  // Border
  border:       'rgba(140,90,255,0.18)',
  borderSubtle: 'rgba(255,255,255,0.07)',

  // Shadows / glow
  cardShadow: '0 0 25px rgba(110,70,255,0.08)',
  glowSm:     '0 0 12px rgba(110,70,255,0.18)',

  // Font
  font: 'Inter, ui-sans-serif, system-ui, sans-serif',
};

/** Standard dark card style */
export const card = (extra = {}) => ({
  background:   ds.bgCard,
  border:       `1px solid ${ds.border}`,
  borderRadius: '1rem',
  boxShadow:    ds.cardShadow,
  ...extra,
});

/** Tiny label pill — colored */
export const pill = (color) => ({
  background:   `${color}18`,
  border:       `1px solid ${color}30`,
  borderRadius: 999,
  padding:      '0.22rem 0.65rem',
  fontSize:     '0.67rem',
  fontWeight:   700,
  color,
  letterSpacing: '0.06em',
});

/** Section number badge */
export const numBadge = (color) => ({
  width: 22, height: 22,
  borderRadius: '50%',
  background: `${color}18`,
  border: `1px solid ${color}38`,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  flexShrink: 0,
  fontSize: '0.63rem', fontWeight: 800, color,
});

/** Ambient purple glow — positioned absolutely */
export const ambientGlow = (size = 300, opacity = 0.06, top = '0%', left = '50%') => ({
  position: 'absolute',
  top, left,
  transform: 'translate(-50%, -50%)',
  width: size, height: size,
  borderRadius: '50%',
  background: `radial-gradient(circle, rgba(110,70,255,${opacity}) 0%, transparent 70%)`,
  pointerEvents: 'none',
});