/**
 * Astryx theme for the Freelancing Agency site.
 * Mirrors the site's own design system (app/globals.css @theme): white canvas,
 * indigo #4f46e5 accent, slate text, Poppins, 12px controls and 16px cards.
 * Rebuild after every edit: npx @astryxdesign/cli theme build themes/indigo/indigoTheme.ts
 */
import {defineTheme} from '@astryxdesign/core/theme';
import {themePalette} from '@astryxdesign/core/palette';
import {neutralTheme} from '@astryxdesign/theme-neutral';

/** The site is light only */
export const colorModes = ['light'];

export const indigoTheme = defineTheme({
  name: 'indigo',
  extends: neutralTheme,
  palette: themePalette({
    accent: '#4f46e5',
    neutral: '#64748b',
    danger: '#ef4444',
    recipe: 'astryx-oklch-v2',
  }),
  typography: {
    body: {family: 'Poppins', fallbacks: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'},
    heading: {family: 'Poppins', fallbacks: 'ui-sans-serif, system-ui, sans-serif'},
  },
  tokens: {
    // Brand colors, pinned so they match the rest of the site exactly
    '--color-accent': ['#4f46e5', '#4f46e5'],
    '--color-on-accent': ['#ffffff', '#ffffff'],
    '--color-background-body': ['#ffffff', '#ffffff'],
    '--color-background-surface': ['#ffffff', '#ffffff'],
    '--color-text-primary': ['#0f172a', '#0f172a'],
    '--color-text-secondary': ['#475569', '#475569'],
    // Shared names with the site's Tailwind tokens: keep the same values
    '--color-border': ['#f1f5f9', '#f1f5f9'],
    '--color-border-control': ['#e2e8f0', '#e2e8f0'],
    // Body text matches the site: 16px on 26px
    '--text-body-size': '1rem',
    '--text-body-leading': '1.625',
    // Corners: 8px inner, 12px controls, 16px cards, 24px large panels
    '--radius-inner': '8px',
    '--radius-element': '12px',
    '--radius-container': '16px',
    '--radius-page': '24px',
  },
});
