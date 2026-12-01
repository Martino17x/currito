import { useEffect, useRef, useState } from 'react';
import { isResumeEmpty } from '../../data/defaults';
import { ensureFontLoaded } from '../../lib/fonts';
import { useResumeStore } from '../../store/resumeStore';
import type { Resume } from '../../types/resume';
import { docVars } from '../templates/shared';
import { AlertIcon, SparklesIcon } from '../ui/icons';
import { CanvasContext, type CanvasTarget } from './CanvasContext';
import { CanvasFloatingToolbar } from './CanvasFloatingToolbar';
import { TemplateRenderer } from './TemplateRenderer';

const PAGE_W = 210; // mm
const PAGE_H = 297; // mm
const MM_TO_PX = 96 / 25.4;
const PAD = 40; // padding del contenedor (2 × 1.25rem)
const MIN_ZOOM = 0.3;
const MAX_ZOOM = 1.25;

export function ResumePreview({
  resume,
  zoom,
  presetZoom,
  onOverflowChange,
  onEffectiveZoomChange,
  onFitReady,
  editMode,
  onEditSection,
  onEmptyAction,
  selectedTarget,
  onSelectTarget,
  onAddText,
  onAddImage,
  onAddShape,
}: {
  resume: Resume;
  zoom: number | null;
  presetZoom: number;
  onOverflowChange?: (overflow: boolean) => void;
  onEffectiveZoomChange?: (zoom: number) => void;
  onFitReady?: (zoom: number) => void;
  editMode?: boolean;
  onEditSection?: (sectionId: string) => void;
  onEmptyAction?: () => void;
  selectedTarget?: CanvasTarget | null;
  onSelectTarget?: (target: CanvasTarget | null) => void;
  onAddText?: () => void;
  onAddImage?: () => void;
  onAddShape?: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const docRef = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);
  const [internalSelected, setInternalSelected] = useState<CanvasTarget | null>(null);
  const isEmpty = isResumeEmpty(resume);

  const updateSectionStyle = useResumeStore((s) => s.updateSectionStyle);
  const updateFreeElement = useResumeStore((s) => s.updateFreeElement);
  const removeFreeElement = useResumeStore((s) => s.removeFreeElement);

  const selected = selectedTarget !== undefined ? selectedTarget : internalSelected;
  const setSelected = onSelectTarget ?? setInternalSelected;

  // Cargar dinámicamente las fuentes activas de Google Fonts (documento, secciones y elementos libres).
  useEffect(() => {
    ensureFontLoaded(resume.theme.fontFamily);
    ensureFontLoaded(resume.theme.headingFontFamily);
    ensureFontLoaded(resume.theme.fontHeadingCss);
    ensureFontLoaded(resume.theme.fontBodyCss);
    if (resume.sectionStyles) {
      for (const st of Object.values(resume.sectionStyles)) {
        ensureFontLoaded(st.fontFamily);
      }
    }
    if (resume.freeElements) {
      for (const el of resume.freeElements) {
        ensureFontLoaded(el.fontFamily);
      }
    }
  }, [resume.theme, resume.sectionStyles, resume.freeElements]);

  // Limpiar selección al salir del modo Diseño Libre.
  useEffect(() => {
    if (!editMode) setSelected(null);
  }, [editMode, setSelected]);

  // Atajos de teclado en modo Diseño Libre (Escape = deseleccionar, Delete = borrar elemento libre).
  useEffect(() => {
    if (!editMode || !selected) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'Escape') {
        setSelected(null);
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && selected.kind === 'element') {
        e.preventDefault();
        removeFreeElement(resume.id, selected.id);
        setSelected(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [editMode, selected, resume.id, removeFreeElement, setSelected]);

  // Fit: zoom que hace entrar el documento completo en el área visible.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const measure = () => {
      const fitW = (el.clientWidth - PAD) / (PAGE_W * MM_TO_PX);
      const fitH = (el.clientHeight - PAD) / (PAGE_H * MM_TO_PX);
      const fit = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Math.min(fitW, fitH)));
      onFitReady?.(fit);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [onFitReady]);

  // Overflow REAL: el contenido del documento supera la altura de una hoja A4.
  useEffect(() => {
    const el = docRef.current;
    if (!el || isEmpty) return;
    const pageH = PAGE_H * MM_TO_PX;
    const TOLERANCE = 56;
    const check = () => {
      const o = el.scrollHeight > pageH + TOLERANCE;
      setOverflow(o);
      onOverflowChange?.(o);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [resume, onOverflowChange, isEmpty]);

  const effective = zoom ?? presetZoom;

  useEffect(() => {
    onEffectiveZoomChange?.(effective);
  }, [effective, onEffectiveZoomChange]);

  // CV recién creado (sin secciones): guía en vez de un documento vacío.
  if (isEmpty) {
    return (
      <div className="preview-scroll">
        <div className="preview-empty">
          <span className="preview-empty-icon">
            <SparklesIcon width={26} height={26} />
          </span>
          <p className="preview-empty-title">Tu currículum todavía no tiene secciones</p>
          <p className="preview-empty-sub">Empezá a escribir para ver cómo progresa.</p>
          {onEmptyAction && (
            <button type="button" className="btn-primary" onClick={onEmptyAction}>
              Ver secciones
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="preview-wrap">
      {editMode && (
        <CanvasFloatingToolbar
          resume={resume}
          selected={selected}
          onSelect={setSelected}
          onEditSection={onEditSection}
          onAddText={onAddText ?? (() => {})}
          onAddImage={onAddImage ?? (() => {})}
          onAddShape={onAddShape ?? (() => {})}
        />
      )}

      <div
        className="preview-scroll"
        ref={scrollRef}
        onPointerDown={(e) => {
          if (editMode && e.target === e.currentTarget) setSelected(null);
        }}
      >
        <div className="preview-stage" style={{ width: `${PAGE_W * effective}mm` }}>
          <div
            className={`page-frame ${editMode ? 'page-frame--canvas' : ''}`}
            style={{
              width: `${PAGE_W}mm`,
              minHeight: `${PAGE_H}mm`,
              transform: `scale(${effective})`,
              transformOrigin: 'top center',
            }}
          >
            <div
              className="doc-page"
              style={docVars(resume.theme)}
              ref={docRef}
              onPointerDown={(e) => {
                if (editMode && e.target === e.currentTarget) setSelected(null);
              }}
            >
              <CanvasContext.Provider
                value={{
                  resume,
                  interactive: Boolean(editMode),
                  zoom: effective,
                  selected,
                  onSelect: setSelected,
                  onEditSection,
                  onUpdateSectionStyle: (secId, patch) =>
                    updateSectionStyle(resume.id, secId, patch),
                  onUpdateElement: (elId, patch) => updateFreeElement(resume.id, elId, patch),
                  onRemoveElement: (elId) => removeFreeElement(resume.id, elId),
                }}
              >
                <TemplateRenderer resume={resume} />
              </CanvasContext.Provider>
            </div>
          </div>

          {overflow && (
            <div className="page-break-marker" style={{ top: `${PAGE_H * effective}mm` }} role="status">
              <span className="page-break-line" />
              <span className="page-break-label">
                <AlertIcon width={14} height={14} />
                <span className="page-break-label-text">
                  <strong>Fin de la página 1</strong>
                  <small>El contenido continúa en una 2.ª hoja</small>
                </span>
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
