import {
  createContext,
  useContext,
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { ensureFontLoaded, getFontCss } from '../../lib/fonts';
import type { Resume } from '../../types/resume';
import type { CanvasElement, SectionStyleOverride } from '../../types/theme';

export type CanvasTarget = { kind: 'section' | 'element'; id: string };

export const PHOTO_BLOCK_ID = '__photo';
export const CONTACT_BLOCK_ID = '__contact';

export interface CanvasContextValue {
  resume: Resume;
  interactive: boolean;
  zoom: number;
  selected: CanvasTarget | null;
  onSelect: (target: CanvasTarget | null) => void;
  onEditSection?: (sectionId: string) => void;
  onUpdateSectionStyle?: (sectionId: string, patch: Partial<SectionStyleOverride>) => void;
  onUpdateElement?: (elementId: string, patch: Partial<CanvasElement>) => void;
  onRemoveElement?: (elementId: string) => void;
}

export const CanvasContext = createContext<CanvasContextValue | null>(null);

export function useCanvasContext(): CanvasContextValue | null {
  return useContext(CanvasContext);
}

/** Construye los estilos CSS de una sección o bloque (aplicados en preview y en PDF/impresión). */
export function buildSectionInlineStyle(
  resume: Resume | undefined,
  override?: SectionStyleOverride,
): CSSProperties | undefined {
  if (!override) return undefined;
  const style: CSSProperties & Record<string, string | number | undefined> = {};

  const tx = override.offsetX ?? 0;
  const ty = override.offsetY ?? 0;
  const rot = override.rotate ?? 0;
  const sc = override.scale ?? 1;
  if (tx !== 0 || ty !== 0 || rot !== 0 || sc !== 1) {
    const parts: string[] = [];
    if (tx !== 0 || ty !== 0) parts.push(`translate(${tx}px, ${ty}px)`);
    if (rot !== 0) parts.push(`rotate(${rot}deg)`);
    if (sc !== 1) parts.push(`scale(${sc})`);
    style.transform = parts.join(' ');
    style.transformOrigin = 'center center';
  }
  if (override.zIndex !== undefined) {
    style.position = 'relative';
    style.zIndex = override.zIndex;
  }
  if (override.fontSizeDelta && resume) {
    const nextBase = Math.max(6, Math.min(28, resume.theme.baseFontSize + override.fontSizeDelta));
    const nextHeading = Math.max(8, nextBase * resume.theme.headingScale);
    style['--doc-base-pt'] = `${nextBase}pt`;
    style['--doc-heading-pt'] = `${nextHeading}pt`;
    style['--doc-name-pt'] = `${nextHeading * 1.35}pt`;
    style.fontSize = `${nextBase}pt`;
  }
  if (override.fontFamily) {
    ensureFontLoaded(override.fontFamily);
    const css = getFontCss(override.fontFamily);
    style.fontFamily = css;
    style['--doc-font'] = css;
    style['--font-body'] = css;
    style['--font-heading'] = css;
  }
  if (override.textAlign) style.textAlign = override.textAlign;
  if (override.textColor) {
    style.color = override.textColor;
    style['--doc-text'] = override.textColor;
    style['--main-text'] = override.textColor;
    style['--sidebar-ink'] = override.textColor;
  }
  if (override.bgColor) {
    style.backgroundColor = override.bgColor;
    style.padding = `${override.padding ?? 8}px`;
    style.borderRadius = `${override.borderRadius ?? 6}px`;
  } else if (override.padding) {
    style.padding = `${override.padding}px`;
  }
  if (override.opacity !== undefined && override.opacity < 1) {
    style.opacity = override.opacity;
  }

  return Object.keys(style).length ? style : undefined;
}

/**
 * Hook que dota a cualquier bloque o sección (incluida la foto y el contacto)
 * de selección, arrastre (X/Y), doble clic para editar contenido y estilos persistentes en PDF.
 */
export function useCanvasSection(sectionId: string | undefined, editSectionId?: string) {
  const ctx = useCanvasContext();
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  if (!ctx || !sectionId) {
    return {
      interactive: false,
      selected: false,
      style: undefined as CSSProperties | undefined,
      handlers: {},
      openEditor: undefined as (() => void) | undefined,
    };
  }

  const targetEditId = editSectionId ?? sectionId;
  const override = ctx.resume.sectionStyles?.[sectionId];
  const style = buildSectionInlineStyle(ctx.resume, override);
  const selected =
    ctx.interactive && ctx.selected?.kind === 'section' && ctx.selected.id === sectionId;

  if (!ctx.interactive) {
    return {
      interactive: false,
      selected: false,
      style,
      handlers: {},
      openEditor: undefined,
    };
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    const targetEl = e.target as HTMLElement;
    if (targetEl.closest('button, input, textarea, select')) return;

    e.stopPropagation();
    ctx.onSelect({ kind: 'section', id: sectionId });

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = override?.offsetX ?? 0;
    const origY = override?.offsetY ?? 0;
    const zoom = ctx.zoom || 1;
    dragRef.current = { startX, startY, origX, origY, moved: false };

    const onMove = (ev: PointerEvent) => {
      const d = dragRef.current;
      if (!d) return;
      const dx = (ev.clientX - d.startX) / zoom;
      const dy = (ev.clientY - d.startY) / zoom;
      if (!d.moved && Math.hypot(dx, dy) < 3) return;
      d.moved = true;
      ctx.onUpdateSectionStyle?.(sectionId, {
        offsetX: Math.round(d.origX + dx),
        offsetY: Math.round(d.origY + dy),
      });
    };

    const onUp = () => {
      dragRef.current = null;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const onDoubleClick = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    ctx.onEditSection?.(targetEditId);
  };

  return {
    interactive: true,
    selected,
    style,
    handlers: {
      onPointerDown,
      onDoubleClick,
      'data-canvas-section': sectionId,
    },
    openEditor: () => ctx.onEditSection?.(targetEditId),
  };
}

/**
 * Envoltorio reutilizable para bloques de plantilla que no pasan por SectionView
 * (foto de perfil, bloque de contacto, cabecera lateral, resumen destacado, etc.).
 */
export function CanvasBlock({
  blockId,
  label,
  editSectionId,
  className = '',
  as = 'div',
  children,
}: {
  blockId?: string;
  label: string;
  editSectionId?: string;
  className?: string;
  as?: 'div' | 'section' | 'header';
  children: ReactNode;
}) {
  const { interactive, selected, style, handlers, openEditor } = useCanvasSection(
    blockId,
    editSectionId,
  );
  const Tag = as;
  return (
    <Tag
      className={`${className} ${interactive ? 'canvas-sec' : ''} ${selected ? 'canvas-sec--selected' : ''}`}
      style={style}
      {...handlers}
    >
      {selected && (
        <div className="canvas-sec-badge">
          <span>{label}</span>
          {openEditor && (
            <button
              type="button"
              className="canvas-sec-badge__btn"
              onClick={(e) => {
                e.stopPropagation();
                openEditor();
              }}
            >
              Editar
            </button>
          )}
        </div>
      )}
      {children}
    </Tag>
  );
}
