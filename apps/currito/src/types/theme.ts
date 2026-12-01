export type FontId = string;

export type SpacingPreset = 'compact' | 'comfortable' | 'relaxed';
export type HeaderStyle = 'accent-bar' | 'underline' | 'simple' | 'pill' | 'pill-white';
export type HeaderVariant =
  | 'default'
  | 'split-strip'
  | 'arch-right'
  | 'top-band'
  | 'pill-sidebar'
  | 'organic-oval'
  | 'split-warm';
export type ColumnsPreset = 1 | 2;
export type DynamicLayoutClass =
  | 'layout-sidebar-left'
  | 'layout-sidebar-right'
  | 'layout-single-column'
  | 'sidebar-left'
  | 'sidebar-right'
  | 'sidebar-pastel'
  | 'sidebar-dark'
  | 'header-banner'
  | 'minimal-ats'
  | 'editorial-split'
  | 'modern-cards';

export type PhotoStyle = 'circle' | 'squircle' | 'offset-frame' | 'rect';
export type TextAlignOption = 'left' | 'center' | 'right' | 'justify';

/** Estilo y posicionamiento libre por sección o bloque (foto, contacto, encabezado). */
export interface SectionStyleOverride {
  offsetX?: number;
  offsetY?: number;
  rotate?: number;
  /** Escala visual del bloque (especialmente útil para agrandar/achicar la foto). */
  scale?: number;
  /** Ajuste relativo de tamaño de letra en puntos (ej. -3 a +10). */
  fontSizeDelta?: number;
  fontFamily?: FontId;
  textAlign?: TextAlignOption;
  textColor?: string;
  bgColor?: string;
  padding?: number;
  borderRadius?: number;
  /** Capa z-index para superponer/interponer secciones con textos o imágenes. */
  zIndex?: number;
  opacity?: number;
}

export type CanvasElementKind = 'text' | 'image' | 'shape';
export type CanvasShapeType = 'rect' | 'rounded' | 'circle' | 'pill';

/** Elemento libre sobre la hoja A4 (texto, imagen o forma) movible, redimensionable y superponible. */
export interface CanvasElement {
  id: string;
  kind: CanvasElementKind;
  /** Posición X en px relativos a la hoja A4 (794×1123px a 96dpi). */
  x: number;
  /** Posición Y en px relativos a la hoja A4. */
  y: number;
  width: number;
  height: number;
  rotate?: number;
  zIndex: number;
  opacity?: number;
  // Propiedades de texto
  text?: string;
  fontFamily?: FontId;
  fontSize?: number;
  fontWeight?: 400 | 600 | 700;
  fontStyle?: 'normal' | 'italic';
  textAlign?: TextAlignOption;
  color?: string;
  bgColor?: string;
  borderRadius?: number;
  // Propiedades de imagen
  src?: string;
  objectFit?: 'cover' | 'contain';
  // Propiedades de forma
  shapeType?: CanvasShapeType;
  borderColor?: string;
  borderWidth?: number;
}

export interface ThemeConfig {
  accentColor: string;
  fontFamily: FontId;
  /** Tipografía opcional solo para títulos y nombre (si se omite, usa fontFamily). */
  headingFontFamily?: FontId;
  /** Tamaño base del cuerpo en puntos (7.5-20). */
  baseFontSize: number;
  /** Multiplicador para encabezados (1.0-2.2). */
  headingScale: number;
  spacing: SpacingPreset;
  headerStyle: HeaderStyle;
  /** Organización visual / encabezado estilo editorial. */
  headerVariant?: HeaderVariant;
  /** Cantidad de columnas para las secciones del cuerpo (el header va a lo ancho). */
  columns: ColumnsPreset;
  nameUppercase: boolean;
  /** Muestra etiquetas de texto (Email:, Tel:) en el contacto. Texto plano = ATS-safe. */
  contactLabels: boolean;
  /** Campos dinámicos del catálogo de 50 plantillas y organizador de colores */
  catalogId?: number;
  primaryColor?: string;
  bgSidebar?: string;
  sidebarText?: string;
  mainBg?: string;
  mainText?: string;
  mutedText?: string;
  badgeBg?: string;
  badgeText?: string;
  photoStyle?: PhotoStyle;
  fontHeadingCss?: string;
  fontBodyCss?: string;
  layoutClass?: DynamicLayoutClass;
}
