import type { FontId } from '../types/theme';
import type { Resume } from '../types/resume';

export type FontCategory = 'sans' | 'serif' | 'display' | 'handwriting' | 'mono';

export interface FontMeta {
  id: FontId;
  label: string;
  css: string;
  /** Nombre exacto en Google Fonts (null para fuentes de sistema). */
  googleFamily: string | null;
  category: FontCategory;
  /** Fuentes que los ATS reconocen sin problemas. */
  safe: boolean;
}

export const FONT_CATEGORY_LABELS: Record<FontCategory | 'all', string> = {
  all: 'Todas',
  sans: 'Sans-Serif',
  serif: 'Serif / APA',
  display: 'Display',
  handwriting: 'Manuscrita',
  mono: 'Tech / Mono',
};

interface FontSeed {
  id: string;
  label: string;
  googleFamily: string | null;
  css?: string;
  category: FontCategory;
  safe?: boolean;
}

/** Catálogo curado de 108 tipografías (clásicas ATS + Google Fonts profesionales, editoriales y creativas). */
const FONT_SEEDS: FontSeed[] = [
  // ===== Clásicas de sistema y ATS prioritarias (18 originales preservadas con los mismos IDs) =====
  { id: 'helvetica', label: 'Helvetica', googleFamily: null, css: "'Helvetica Neue', Helvetica, Arial, sans-serif", category: 'sans', safe: true },
  { id: 'arial', label: 'Arial', googleFamily: null, css: "Arial, 'Helvetica Neue', Helvetica, sans-serif", category: 'sans', safe: true },
  { id: 'calibri', label: 'Calibri', googleFamily: null, css: "Calibri, 'Segoe UI', Arial, sans-serif", category: 'sans', safe: true },
  { id: 'roboto', label: 'Roboto', googleFamily: 'Roboto', category: 'sans', safe: true },
  { id: 'opensans', label: 'Open Sans', googleFamily: 'Open Sans', category: 'sans', safe: true },
  { id: 'verdana', label: 'Verdana', googleFamily: null, css: "Verdana, Geneva, sans-serif", category: 'sans', safe: true },
  { id: 'georgia', label: 'Georgia', googleFamily: null, css: "Georgia, 'Times New Roman', serif", category: 'serif', safe: true },
  { id: 'times', label: 'Times New Roman (APA 7)', googleFamily: null, css: "'Times New Roman', Times, serif", category: 'serif', safe: true },
  { id: 'inter', label: 'Inter', googleFamily: 'Inter', category: 'sans', safe: true },
  { id: 'montserrat', label: 'Montserrat', googleFamily: 'Montserrat', category: 'sans', safe: true },
  { id: 'lato', label: 'Lato', googleFamily: 'Lato', category: 'sans', safe: true },
  { id: 'garamond', label: 'EB Garamond (Académica)', googleFamily: 'EB Garamond', category: 'serif', safe: true },
  { id: 'cambria', label: 'Cambria', googleFamily: null, css: "Cambria, Georgia, 'Times New Roman', serif", category: 'serif', safe: true },
  { id: 'trebuchet', label: 'Trebuchet MS', googleFamily: null, css: "'Trebuchet MS', 'Lucida Sans Unicode', Arial, sans-serif", category: 'sans', safe: true },
  { id: 'playfair', label: 'Playfair Display', googleFamily: 'Playfair Display', category: 'serif', safe: true },
  { id: 'poppins', label: 'Poppins', googleFamily: 'Poppins', category: 'sans', safe: true },
  { id: 'raleway', label: 'Raleway', googleFamily: 'Raleway', category: 'sans', safe: true },
  { id: 'merriweather', label: 'Merriweather', googleFamily: 'Merriweather', category: 'serif', safe: true },

  // ===== Sans-Serif Modernas & Corporativas (+36) =====
  { id: 'plus-jakarta-sans', label: 'Plus Jakarta Sans', googleFamily: 'Plus Jakarta Sans', category: 'sans', safe: true },
  { id: 'dm-sans', label: 'DM Sans', googleFamily: 'DM Sans', category: 'sans', safe: true },
  { id: 'work-sans', label: 'Work Sans', googleFamily: 'Work Sans', category: 'sans', safe: true },
  { id: 'nunito', label: 'Nunito', googleFamily: 'Nunito', category: 'sans', safe: true },
  { id: 'nunito-sans', label: 'Nunito Sans', googleFamily: 'Nunito Sans', category: 'sans', safe: true },
  { id: 'source-sans-3', label: 'Source Sans 3', googleFamily: 'Source Sans 3', category: 'sans', safe: true },
  { id: 'public-sans', label: 'Public Sans', googleFamily: 'Public Sans', category: 'sans', safe: true },
  { id: 'manrope', label: 'Manrope', googleFamily: 'Manrope', category: 'sans', safe: true },
  { id: 'outfit', label: 'Outfit', googleFamily: 'Outfit', category: 'sans', safe: true },
  { id: 'figtree', label: 'Figtree', googleFamily: 'Figtree', category: 'sans', safe: true },
  { id: 'rubik', label: 'Rubik', googleFamily: 'Rubik', category: 'sans', safe: true },
  { id: 'mulish', label: 'Mulish', googleFamily: 'Mulish', category: 'sans', safe: true },
  { id: 'karla', label: 'Karla', googleFamily: 'Karla', category: 'sans', safe: true },
  { id: 'barlow', label: 'Barlow', googleFamily: 'Barlow', category: 'sans', safe: true },
  { id: 'barlow-condensed', label: 'Barlow Condensed', googleFamily: 'Barlow Condensed', category: 'sans', safe: true },
  { id: 'heebo', label: 'Heebo', googleFamily: 'Heebo', category: 'sans', safe: true },
  { id: 'hind', label: 'Hind', googleFamily: 'Hind', category: 'sans', safe: true },
  { id: 'ibm-plex-sans', label: 'IBM Plex Sans', googleFamily: 'IBM Plex Sans', category: 'sans', safe: true },
  { id: 'fira-sans', label: 'Fira Sans', googleFamily: 'Fira Sans', category: 'sans', safe: true },
  { id: 'pt-sans', label: 'PT Sans', googleFamily: 'PT Sans', category: 'sans', safe: true },
  { id: 'noto-sans', label: 'Noto Sans', googleFamily: 'Noto Sans', category: 'sans', safe: true },
  { id: 'ubuntu', label: 'Ubuntu', googleFamily: 'Ubuntu', category: 'sans', safe: true },
  { id: 'quicksand', label: 'Quicksand', googleFamily: 'Quicksand', category: 'sans', safe: true },
  { id: 'josefin-sans', label: 'Josefin Sans', googleFamily: 'Josefin Sans', category: 'sans', safe: true },
  { id: 'jost', label: 'Jost', googleFamily: 'Jost', category: 'sans', safe: true },
  { id: 'lexend', label: 'Lexend', googleFamily: 'Lexend', category: 'sans', safe: true },
  { id: 'urbanist', label: 'Urbanist', googleFamily: 'Urbanist', category: 'sans', safe: true },
  { id: 'sora', label: 'Sora', googleFamily: 'Sora', category: 'sans', safe: true },
  { id: 'space-grotesk', label: 'Space Grotesk', googleFamily: 'Space Grotesk', category: 'sans', safe: true },
  { id: 'archivo', label: 'Archivo', googleFamily: 'Archivo', category: 'sans', safe: true },
  { id: 'red-hat-display', label: 'Red Hat Display', googleFamily: 'Red Hat Display', category: 'sans', safe: true },
  { id: 'cabin', label: 'Cabin', googleFamily: 'Cabin', category: 'sans', safe: true },
  { id: 'assistant', label: 'Assistant', googleFamily: 'Assistant', category: 'sans', safe: true },
  { id: 'exo-2', label: 'Exo 2', googleFamily: 'Exo 2', category: 'sans', safe: true },
  { id: 'titillium-web', label: 'Titillium Web', googleFamily: 'Titillium Web', category: 'sans', safe: true },
  { id: 'be-vietnam-pro', label: 'Be Vietnam Pro', googleFamily: 'Be Vietnam Pro', category: 'sans', safe: true },
  { id: 'albert-sans', label: 'Albert Sans', googleFamily: 'Albert Sans', category: 'sans', safe: true },
  { id: 'epilogue', label: 'Epilogue', googleFamily: 'Epilogue', category: 'sans', safe: true },
  { id: 'libre-franklin', label: 'Libre Franklin', googleFamily: 'Libre Franklin', category: 'sans', safe: true },
  { id: 'commissioner', label: 'Commissioner', googleFamily: 'Commissioner', category: 'sans', safe: true },

  // ===== Serif / Editoriales / Jurídicas / Académicas (+20) =====
  { id: 'lora', label: 'Lora', googleFamily: 'Lora', category: 'serif', safe: true },
  { id: 'libre-baskerville', label: 'Libre Baskerville', googleFamily: 'Libre Baskerville', category: 'serif', safe: true },
  { id: 'crimson-pro', label: 'Crimson Pro', googleFamily: 'Crimson Pro', category: 'serif', safe: true },
  { id: 'cormorant-garamond', label: 'Cormorant Garamond', googleFamily: 'Cormorant Garamond', category: 'serif', safe: true },
  { id: 'source-serif-4', label: 'Source Serif 4', googleFamily: 'Source Serif 4', category: 'serif', safe: true },
  { id: 'pt-serif', label: 'PT Serif', googleFamily: 'PT Serif', category: 'serif', safe: true },
  { id: 'noto-serif', label: 'Noto Serif', googleFamily: 'Noto Serif', category: 'serif', safe: true },
  { id: 'dm-serif-display', label: 'DM Serif Display', googleFamily: 'DM Serif Display', category: 'serif', safe: true },
  { id: 'dm-serif-text', label: 'DM Serif Text', googleFamily: 'DM Serif Text', category: 'serif', safe: true },
  { id: 'bitter', label: 'Bitter', googleFamily: 'Bitter', category: 'serif', safe: true },
  { id: 'arvo', label: 'Arvo', googleFamily: 'Arvo', category: 'serif', safe: true },
  { id: 'spectral', label: 'Spectral', googleFamily: 'Spectral', category: 'serif', safe: true },
  { id: 'fraunces', label: 'Fraunces', googleFamily: 'Fraunces', category: 'serif', safe: true },
  { id: 'bodoni-moda', label: 'Bodoni Moda', googleFamily: 'Bodoni Moda', category: 'serif', safe: false },
  { id: 'prata', label: 'Prata', googleFamily: 'Prata', category: 'serif', safe: false },
  { id: 'vollkorn', label: 'Vollkorn', googleFamily: 'Vollkorn', category: 'serif', safe: true },
  { id: 'cardo', label: 'Cardo', googleFamily: 'Cardo', category: 'serif', safe: true },
  { id: 'alegreya', label: 'Alegreya', googleFamily: 'Alegreya', category: 'serif', safe: true },
  { id: 'domine', label: 'Domine', googleFamily: 'Domine', category: 'serif', safe: true },
  { id: 'newsreader', label: 'Newsreader', googleFamily: 'Newsreader', category: 'serif', safe: true },
  { id: 'rokkitt', label: 'Rokkitt', googleFamily: 'Rokkitt', category: 'serif', safe: true },
  { id: 'zilla-slab', label: 'Zilla Slab', googleFamily: 'Zilla Slab', category: 'serif', safe: true },

  // ===== Display / Creativas / Titulares (+15) =====
  { id: 'syne', label: 'Syne', googleFamily: 'Syne', category: 'display', safe: false },
  { id: 'oswald', label: 'Oswald', googleFamily: 'Oswald', category: 'display', safe: true },
  { id: 'bebas-neue', label: 'Bebas Neue', googleFamily: 'Bebas Neue', category: 'display', safe: false },
  { id: 'anton', label: 'Anton', googleFamily: 'Anton', category: 'display', safe: false },
  { id: 'abril-fatface', label: 'Abril Fatface', googleFamily: 'Abril Fatface', category: 'display', safe: false },
  { id: 'cinzel', label: 'Cinzel', googleFamily: 'Cinzel', category: 'display', safe: false },
  { id: 'comfortaa', label: 'Comfortaa', googleFamily: 'Comfortaa', category: 'display', safe: false },
  { id: 'righteous', label: 'Righteous', googleFamily: 'Righteous', category: 'display', safe: false },
  { id: 'archivo-black', label: 'Archivo Black', googleFamily: 'Archivo Black', category: 'display', safe: false },
  { id: 'alfa-slab-one', label: 'Alfa Slab One', googleFamily: 'Alfa Slab One', category: 'display', safe: false },
  { id: 'unbounded', label: 'Unbounded', googleFamily: 'Unbounded', category: 'display', safe: false },
  { id: 'bricolage-grotesque', label: 'Bricolage Grotesque', googleFamily: 'Bricolage Grotesque', category: 'display', safe: true },
  { id: 'fjalla-one', label: 'Fjalla One', googleFamily: 'Fjalla One', category: 'display', safe: false },
  { id: 'poiret-one', label: 'Poiret One', googleFamily: 'Poiret One', category: 'display', safe: false },
  { id: 'marcellus', label: 'Marcellus', googleFamily: 'Marcellus', category: 'display', safe: true },

  // ===== Manuscritas / Firma / Portadas (+10) =====
  { id: 'great-vibes', label: 'Great Vibes (Firma)', googleFamily: 'Great Vibes', category: 'handwriting', safe: false },
  { id: 'dancing-script', label: 'Dancing Script', googleFamily: 'Dancing Script', category: 'handwriting', safe: false },
  { id: 'pacifico', label: 'Pacifico', googleFamily: 'Pacifico', category: 'handwriting', safe: false },
  { id: 'sacramento', label: 'Sacramento', googleFamily: 'Sacramento', category: 'handwriting', safe: false },
  { id: 'allura', label: 'Allura', googleFamily: 'Allura', category: 'handwriting', safe: false },
  { id: 'parisienne', label: 'Parisienne', googleFamily: 'Parisienne', category: 'handwriting', safe: false },
  { id: 'caveat', label: 'Caveat', googleFamily: 'Caveat', category: 'handwriting', safe: false },
  { id: 'satisfy', label: 'Satisfy', googleFamily: 'Satisfy', category: 'handwriting', safe: false },
  { id: 'alex-brush', label: 'Alex Brush', googleFamily: 'Alex Brush', category: 'handwriting', safe: false },
  { id: 'kalam', label: 'Kalam', googleFamily: 'Kalam', category: 'handwriting', safe: false },

  // ===== Monospace / Tech / Ingeniería (+8) =====
  { id: 'jetbrains-mono', label: 'JetBrains Mono', googleFamily: 'JetBrains Mono', category: 'mono', safe: false },
  { id: 'fira-code', label: 'Fira Code', googleFamily: 'Fira Code', category: 'mono', safe: false },
  { id: 'ibm-plex-mono', label: 'IBM Plex Mono', googleFamily: 'IBM Plex Mono', category: 'mono', safe: false },
  { id: 'source-code-pro', label: 'Source Code Pro', googleFamily: 'Source Code Pro', category: 'mono', safe: false },
  { id: 'roboto-mono', label: 'Roboto Mono', googleFamily: 'Roboto Mono', category: 'mono', safe: false },
  { id: 'space-mono', label: 'Space Mono', googleFamily: 'Space Mono', category: 'mono', safe: false },
  { id: 'inconsolata', label: 'Inconsolata', googleFamily: 'Inconsolata', category: 'mono', safe: false },
  { id: 'courier-prime', label: 'Courier Prime', googleFamily: 'Courier Prime', category: 'mono', safe: false },
];

function fallbackStack(category: FontCategory): string {
  switch (category) {
    case 'serif':
      return "Georgia, 'Times New Roman', serif";
    case 'mono':
      return "'Consolas', 'Courier New', monospace";
    case 'handwriting':
      return 'cursive';
    default:
      return "'Helvetica Neue', Arial, sans-serif";
  }
}

export const FONT_LIST: FontMeta[] = FONT_SEEDS.map((seed) => ({
  id: seed.id,
  label: seed.label,
  googleFamily: seed.googleFamily,
  css: seed.css ?? `'${seed.googleFamily ?? seed.label}', ${fallbackStack(seed.category)}`,
  category: seed.category,
  safe: seed.safe ?? false,
}));

export const FONTS: Record<string, FontMeta> = Object.fromEntries(
  FONT_LIST.map((f) => [f.id, f]),
);

export const FONT_IDS: FontId[] = FONT_LIST.map((f) => f.id);

export function getFontMeta(fontId?: string): FontMeta {
  if (fontId && FONTS[fontId]) return FONTS[fontId];
  return FONTS.helvetica;
}

export function getFontCss(fontId?: string): string {
  return getFontMeta(fontId).css;
}

const loadedGoogleFamilies = new Set<string>();

function buildGoogleFontUrl(family: string): string {
  const encoded = family.trim().replace(/\s+/g, '+');
  return `https://fonts.googleapis.com/css2?family=${encoded}:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap`;
}

/** Carga dinámicamente una tipografía de Google Fonts en <head> (idempotente, SSR-safe). */
export function ensureFontLoaded(fontIdOrFamily?: string | null): void {
  if (!fontIdOrFamily || typeof document === 'undefined') return;
  const meta = FONTS[fontIdOrFamily];
  const family = meta ? meta.googleFamily : extractFirstFontName(fontIdOrFamily);
  if (!family) return;
  if (loadedGoogleFamilies.has(family)) return;
  loadedGoogleFamilies.add(family);

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = buildGoogleFontUrl(family);
  link.dataset.curritoFont = family;
  document.head.appendChild(link);
}

/** Carga un lote de tipografías en un único <link> (para previsualizar en el buscador). */
export function ensureFontsBatchLoaded(fontIds: string[]): void {
  if (typeof document === 'undefined') return;
  const missing: string[] = [];
  for (const id of fontIds) {
    const family = FONTS[id]?.googleFamily;
    if (!family || loadedGoogleFamilies.has(family)) continue;
    loadedGoogleFamilies.add(family);
    missing.push(family);
  }
  if (!missing.length) return;
  const params = missing
    .map((f) => `family=${f.replace(/\s+/g, '+')}:wght@400;700`)
    .join('&');
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?${params}&display=swap`;
  link.dataset.curritoFontBatch = 'true';
  document.head.appendChild(link);
}

function extractFirstFontName(cssOrFamily: string): string | null {
  const first = cssOrFamily.split(',')[0]?.trim().replace(/^['"]|['"]$/g, '') ?? '';
  if (!first) return null;
  const systemSet = new Set([
    'Helvetica Neue',
    'Helvetica',
    'Arial',
    'Calibri',
    'Segoe UI',
    'Verdana',
    'Georgia',
    'Times New Roman',
    'Times',
    'Cambria',
    'Trebuchet MS',
    'Consolas',
    'Courier New',
    'sans-serif',
    'serif',
    'monospace',
    'cursive',
  ]);
  if (systemSet.has(first)) return null;
  return first;
}

/** Devuelve URLs de Google Fonts necesarias para renderizar/imprimir este CV. */
export function collectResumeGoogleFontUrls(resume: Resume): string[] {
  const families = new Set<string>();
  const add = (val?: string) => {
    if (!val) return;
    const meta = FONTS[val];
    const fam = meta ? meta.googleFamily : extractFirstFontName(val);
    if (fam) families.add(fam);
  };

  add(resume.theme.fontFamily);
  add(resume.theme.headingFontFamily);
  add(resume.theme.fontHeadingCss);
  add(resume.theme.fontBodyCss);

  if (resume.sectionStyles) {
    for (const style of Object.values(resume.sectionStyles)) {
      add(style.fontFamily);
    }
  }
  if (resume.freeElements) {
    for (const el of resume.freeElements) {
      add(el.fontFamily);
    }
  }

  return Array.from(families).map(buildGoogleFontUrl);
}
