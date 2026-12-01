import type { FontId } from '../types/theme';

export interface FontMeta {
  label: string;
  css: string;
  category: 'sans' | 'serif' | 'mono';
  /** Fuentes que los ATS reconocen sin fallback (según guías 2026). */
  safe: boolean;
}

export const FONTS: Record<FontId, FontMeta> = {
  inter: {
    label: 'Inter',
    css: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    category: 'sans',
    safe: true,
  },
  'plus-jakarta': {
    label: 'Plus Jakarta Sans',
    css: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    category: 'sans',
    safe: true,
  },
  sora: {
    label: 'Sora',
    css: "'Sora', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    category: 'sans',
    safe: true,
  },
  playfair: {
    label: 'Playfair Display',
    css: "'Playfair Display', Georgia, 'Times New Roman', serif",
    category: 'serif',
    safe: true,
  },
  merriweather: {
    label: 'Merriweather',
    css: "'Merriweather', Georgia, 'Times New Roman', serif",
    category: 'serif',
    safe: true,
  },
  georgia: {
    label: 'Georgia',
    css: "Georgia, 'Times New Roman', serif",
    category: 'serif',
    safe: true,
  },
  'jetbrains-mono': {
    label: 'JetBrains Mono',
    css: "'JetBrains Mono', 'Fira Code', Menlo, Monaco, monospace",
    category: 'mono',
    safe: true,
  },
  helvetica: {
    label: 'Helvetica',
    css: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    category: 'sans',
    safe: true,
  },
  arial: {
    label: 'Arial',
    css: "Arial, 'Helvetica Neue', Helvetica, sans-serif",
    category: 'sans',
    safe: true,
  },
  calibri: {
    label: 'Calibri',
    css: "Calibri, 'Segoe UI', Arial, sans-serif",
    category: 'sans',
    safe: true,
  },
  roboto: {
    label: 'Roboto',
    css: "Roboto, Arial, sans-serif",
    category: 'sans',
    safe: true,
  },
  opensans: {
    label: 'Open Sans',
    css: "'Open Sans', Arial, sans-serif",
    category: 'sans',
    safe: true,
  },
  verdana: {
    label: 'Verdana',
    css: "Verdana, Geneva, sans-serif",
    category: 'sans',
    safe: true,
  },
  times: {
    label: 'Times New Roman',
    css: "'Times New Roman', Times, serif",
    category: 'serif',
    safe: true,
  },
};

export const FONT_IDS = Object.keys(FONTS) as FontId[];
