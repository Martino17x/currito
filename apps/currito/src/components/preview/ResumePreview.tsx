import { useEffect, useMemo, useRef, useState } from 'react';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { isResumeEmpty } from '../../data/defaults';
import { useResumeStore } from '../../store/resumeStore';
import type { Resume } from '../../types/resume';
import { docVars } from '../templates/shared';
import { TemplateRenderer } from './TemplateRenderer';
import { ResumeEditorProvider } from './ResumeEditorContext';
import { AlertIcon, SparklesIcon } from '../ui/icons';

const PAGE_W = 210; // mm
const PAGE_H = 297; // mm
const MM_TO_PX = 96 / 25.4;
const PAD = 40; // padding del contenedor (2 × 1.25rem)
const MIN_ZOOM = 0.3;
const MAX_ZOOM = 1.25;

export interface ResumePreviewProps {
  resume: Resume;
  zoom: number | null;
  presetZoom: number;
  onOverflowChange?: (overflow: boolean) => void;
  onEffectiveZoomChange?: (zoom: number) => void;
  onFitReady?: (zoom: number) => void;
  onEmptyAction?: () => void;
}

export function ResumePreview({
  resume,
  zoom,
  presetZoom,
  onOverflowChange,
  onEffectiveZoomChange,
  onFitReady,
  onEmptyAction,
}: ResumePreviewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const docRef = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);
  const isEmpty = isResumeEmpty(resume);

  const reorderSections = useResumeStore((s) => s.reorderSections);

  const sortableItemIds = useMemo(
    () => resume.sections.filter((s) => s.type !== 'basics').map((s) => s.id),
    [resume.sections],
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const from = resume.sections.findIndex((s) => s.id === active.id);
    const to = resume.sections.findIndex((s) => s.id === over.id);
    if (from < 0 || to < 0) return;
    reorderSections(resume.id, from, to);
  };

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
    <div className="preview-scroll" ref={scrollRef}>
      <div className="preview-stage" style={{ width: `${PAGE_W * effective}mm` }}>
        <div
          className="page-frame"
          style={{
            width: `${PAGE_W}mm`,
            minHeight: `${PAGE_H}mm`,
            transform: `scale(${effective})`,
            transformOrigin: 'top center',
          }}
        >
          <div className="doc-page" style={docVars(resume.theme)} ref={docRef}>
            <ResumeEditorProvider resumeId={resume.id} isEditable={true}>
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={sortableItemIds}
                  strategy={verticalListSortingStrategy}
                >
                  <TemplateRenderer resume={resume} />
                </SortableContext>
              </DndContext>
            </ResumeEditorProvider>
          </div>
        </div>
        {/* Marcador FUERA del frame escalado: queda legible a cualquier zoom. */}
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
  );
}
