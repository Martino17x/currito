import { useState, type ReactNode, type MouseEvent } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  GripVertical,
  Pencil,
  Trash2,
} from 'lucide-react';
import { useResumeEditor } from './ResumeEditorContext';
import type { Section } from '../../types/resume';
import { toast } from '../ui/Toast';

export interface SectionBoundingBoxProps {
  section: Section;
  isFirst?: boolean;
  isLast?: boolean;
  children: ReactNode;
  className?: string;
}

export function SectionBoundingBox({
  section,
  isFirst = false,
  isLast = false,
  children,
  className = '',
}: SectionBoundingBoxProps) {
  const {
    isEditable,
    activeSectionId,
    setActiveSectionId,
    moveSection,
    duplicateSection,
    removeSection,
    toggleSectionVisible,
  } = useResumeEditor();

  const [isHovered, setIsHovered] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isBasics = section.type === 'basics';
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: section.id,
    disabled: !isEditable || isBasics,
  });

  if (!isEditable) {
    return <>{children}</>;
  }

  const isSelected = activeSectionId === section.id;
  const showControls = isHovered || isSelected;

  const handleMoveUp = (e: MouseEvent) => {
    e.stopPropagation();
    if (!isFirst) {
      moveSection(section.id, 'up');
      toast.success(`Sección "${section.title}" subida`);
    }
  };

  const handleMoveDown = (e: MouseEvent) => {
    e.stopPropagation();
    if (!isLast) {
      moveSection(section.id, 'down');
      toast.success(`Sección "${section.title}" bajada`);
    }
  };

  const handleDuplicate = (e: MouseEvent) => {
    e.stopPropagation();
    duplicateSection(section.id);
    toast.success(`Sección "${section.title}" duplicada`);
  };

  const handleToggleVisible = (e: MouseEvent) => {
    e.stopPropagation();
    toggleSectionVisible(section.id);
    toast.info(section.visible ? 'Sección oculta' : 'Sección visible');
  };

  const handleDelete = (e: MouseEvent) => {
    e.stopPropagation();
    if (confirmDelete) {
      removeSection(section.id);
      setConfirmDelete(false);
      toast.success(`Sección "${section.title}" eliminada`);
    } else {
      setConfirmDelete(true);
      window.setTimeout(() => setConfirmDelete(false), 3500);
    }
  };

  const handleEditSidebar = (e: MouseEvent) => {
    e.stopPropagation();
    setActiveSectionId(section.id);
  };

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={`sec-bounding-box ${showControls ? 'sec-bounding-box--active' : ''} ${
        isSelected ? 'sec-bounding-box--selected' : ''
      } ${isDragging ? 'sec-bounding-box--dragging' : ''} ${
        !section.visible ? 'sec-bounding-box--hidden' : ''
      } ${className}`.trim()}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setConfirmDelete(false);
      }}
      onClick={() => setActiveSectionId(section.id)}
      data-section-id={section.id}
    >
      {/* Floating Context Toolbar */}
      {showControls && (
        <div
          className="sec-context-toolbar"
          role="toolbar"
          aria-label={`Herramientas de sección ${section.title}`}
          onClick={(e) => e.stopPropagation()}
        >
          {!isBasics && (
            <button
              type="button"
              className="sec-context-btn sec-context-btn--grip"
              title="Arrastrar para reordenar sección"
              aria-label="Arrastrar para reordenar"
              {...attributes}
              {...listeners}
            >
              <GripVertical size={13} />
            </button>
          )}

          <span className="sec-context-title">{section.title || 'Sección'}</span>

          {!isBasics && (
            <>
              <button
                type="button"
                className="sec-context-btn"
                onClick={handleMoveUp}
                disabled={isFirst}
                title="Mover sección arriba"
                aria-label="Mover sección arriba"
              >
                <ChevronUp size={13} />
              </button>
              <button
                type="button"
                className="sec-context-btn"
                onClick={handleMoveDown}
                disabled={isLast}
                title="Mover sección abajo"
                aria-label="Mover sección abajo"
              >
                <ChevronDown size={13} />
              </button>
              <button
                type="button"
                className="sec-context-btn"
                onClick={handleDuplicate}
                title="Duplicar sección"
                aria-label="Duplicar sección"
              >
                <Copy size={13} />
              </button>
            </>
          )}

          <button
            type="button"
            className="sec-context-btn"
            onClick={handleToggleVisible}
            title={section.visible ? 'Ocultar sección' : 'Mostrar sección'}
            aria-label={section.visible ? 'Ocultar sección' : 'Mostrar sección'}
          >
            {section.visible ? <Eye size={13} /> : <EyeOff size={13} />}
          </button>

          <button
            type="button"
            className="sec-context-btn"
            onClick={handleEditSidebar}
            title="Editar campos detallados en el panel"
            aria-label="Editar en panel lateral"
          >
            <Pencil size={12} />
          </button>

          {!isBasics && (
            <button
              type="button"
              className={`sec-context-btn sec-context-btn--danger ${
                confirmDelete ? 'sec-context-btn--confirm' : ''
              }`}
              onClick={handleDelete}
              title={confirmDelete ? 'Confirmar eliminación' : 'Eliminar sección'}
              aria-label="Eliminar sección"
            >
              <Trash2 size={13} />
              {confirmDelete && <span className="sec-context-confirm-text">¿Borrar?</span>}
            </button>
          )}
        </div>
      )}

      {children}
    </div>
  );
}
