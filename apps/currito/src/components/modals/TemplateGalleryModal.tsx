import { useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Columns,
  Cpu,
  Feather,
  FileCheck,
  LayoutTemplate,
  Layers,
  Palette,
  Plus,
  ShieldCheck,
  X,
} from 'lucide-react';
import { getAllTemplates } from '../../templates/registry';
import type { TemplateCategory, TemplateDefinition } from '../../templates/types';
import { useResumeStore } from '../../store/resumeStore';
import { isResumeEmpty } from '../../data/defaults';
import { getPresetByTemplateId } from '../../data/presets';
import type { Resume } from '../../types/resume';
import { RealResumeThumbnail } from '../templates/RealResumeThumbnail';
import { toast } from '../ui/Toast';

interface TemplateGalleryModalProps {
  resume: Resume;
  onClose: () => void;
}

type FilterCategory = 'all' | TemplateCategory;

interface CategoryTab {
  id: FilterCategory;
  label: string;
  icon: typeof LayoutTemplate;
}

const CATEGORY_TABS: CategoryTab[] = [
  { id: 'all', label: 'Todas', icon: LayoutTemplate },
  { id: 'ats', label: '100% ATS', icon: ShieldCheck },
  { id: 'tech', label: 'Tech & Dev', icon: Cpu },
  { id: 'executive', label: 'Ejecutivas', icon: Layers },
  { id: 'creative', label: 'Creativas', icon: Palette },
  { id: 'minimal', label: 'Minimalistas', icon: Feather },
  { id: 'editorial', label: 'Editorial', icon: Columns },
];

const CATEGORY_LABELS: Record<TemplateCategory, string> = {
  ats: '100% ATS',
  tech: 'Tech & Dev',
  executive: 'Ejecutiva',
  creative: 'Creativa',
  minimal: 'Minimalista',
  editorial: 'Editorial',
};

export function TemplateGalleryModal({ resume, onClose }: TemplateGalleryModalProps) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');
  const setTemplate = useResumeStore((s) => s.setTemplate);
  const importResume = useResumeStore((s) => s.importResume);
  const setActiveResume = useResumeStore((s) => s.setActiveResume);
  const modalRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  const allTemplates = getAllTemplates();
  const filteredTemplates =
    selectedCategory === 'all'
      ? allTemplates
      : allTemplates.filter((t) => t.category === selectedCategory);

  // Focus trap y escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    modalRef.current?.focus();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleSelectTemplate = (template: TemplateDefinition) => {
    if (resume.templateId === template.id) {
      onClose();
      return;
    }
    setTemplate(resume.id, template.id);
    toast.success(`Plantilla cambiada a "${template.name}"`);
    onClose();
  };

  const handleCreateFromTemplate = (template: TemplateDefinition) => {
    const preset = getPresetByTemplateId(template.id);
    importResume(preset);
    setActiveResume(preset.id);
    toast.success(`Nuevo CV creado con plantilla "${template.name}"`);
    onClose();
    navigate(`/cv/${preset.id}`);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        ref={modalRef}
        className="modal template-gallery-modal max-w-5xl w-[90vw]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        {/* Encabezado del Modal */}
        <div className="template-gallery-header">
          <div className="template-gallery-title-wrap">
            <div className="template-gallery-icon" aria-hidden="true">
              <Palette size={20} />
            </div>
            <div>
              <h2 id={titleId} className="template-gallery-title">
                Galería de Plantillas
              </h2>
              <p className="template-gallery-subtitle">
                Elegí el diseño visual ideal para tu perfil profesional. Todos se sincronizan con tus datos.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn-icon template-gallery-close"
            onClick={onClose}
            aria-label="Cerrar galería de plantillas"
          >
            <X size={18} />
          </button>
        </div>

        {/* Barra de Filtros por Categoría */}
        <div className="template-gallery-tabs" role="tablist" aria-label="Categorías de plantillas">
          {CATEGORY_TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = selectedCategory === tab.id;
            const count =
              tab.id === 'all'
                ? allTemplates.length
                : allTemplates.filter((t) => t.category === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`template-tab-btn ${isSelected ? 'template-tab-btn--active' : ''}`}
                onClick={() => setSelectedCategory(tab.id)}
              >
                <Icon size={14} aria-hidden="true" />
                <span>{tab.label}</span>
                <span className="template-tab-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Grid de Plantillas en 3 Columnas A4 */}
        <div
          className="template-gallery-grid"
          role="region"
          aria-label="Lista de plantillas"
        >
          {filteredTemplates.map((template) => {
            const isActive = resume.templateId === template.id;

            return (
              <article
                key={template.id}
                className={`canva-a4-card template-gallery-card ${
                  isActive ? 'canva-a4-card--active template-gallery-card--active' : ''
                }`}
                onClick={() => handleSelectTemplate(template)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectTemplate(template);
                  }
                }}
                aria-label={`Seleccionar plantilla ${template.name}`}
              >
                {/* Hoja A4 con Documento Real Renderizado a Micro-escala */}
                <div className="canva-a4-sheet-wrapper">
                  <div className="canva-a4-sheet">
                    <RealResumeThumbnail
                      resume={
                        isResumeEmpty(resume)
                          ? getPresetByTemplateId(template.id)
                          : { ...resume, templateId: template.id }
                      }
                    />
                  </div>

                  {/* Indicador de Activa en miniatura */}
                  {isActive && (
                    <div className="template-card-active-overlay" aria-hidden="true">
                      <span className="template-card-active-pill">
                        <Check size={13} strokeWidth={3} /> En uso
                      </span>
                    </div>
                  )}

                  {/* Hover Overlay con Botones de Acción */}
                  <div className="canva-a4-hover-overlay" aria-hidden="true">
                    <div className="canva-a4-hover-top">
                      <div>
                        <span className="canva-a4-hover-name">{template.name}</span>
                        <span className="template-card-hover-category">
                          {CATEGORY_LABELS[template.category] || template.category}
                        </span>
                      </div>
                      {template.isAtsGuaranteed ? (
                        <span className="canva-a4-hover-ats canva-a4-hover-ats--safe">
                          <ShieldCheck size={11} /> ATS Safe
                        </span>
                      ) : (
                        <span className="canva-a4-hover-ats canva-a4-hover-ats--visual">
                          <Palette size={11} /> Visual
                        </span>
                      )}
                    </div>

                    <div className="template-card-hover-actions">
                      <button
                        type="button"
                        className={`template-hover-btn ${
                          isActive ? 'template-hover-btn--active' : 'template-hover-btn--primary'
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectTemplate(template);
                        }}
                        aria-label={`Aplicar plantilla ${template.name} a este CV`}
                      >
                        {isActive ? (
                          <>
                            <CheckCircle2 size={14} /> En este CV
                          </>
                        ) : (
                          <>
                            <FileCheck size={14} /> Aplicar a este CV
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        className="template-hover-btn template-hover-btn--secondary"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCreateFromTemplate(template);
                        }}
                        aria-label={`Crear nuevo CV con plantilla ${template.name}`}
                      >
                        <Plus size={14} /> Crear nuevo
                      </button>
                    </div>
                  </div>
                </div>

                {/* Footer Minimalista de la Tarjeta Debajo de la Hoja */}
                <div className="canva-a4-meta-row">
                  <span className="canva-a4-meta-name">{template.name}</span>
                  <div className="template-gallery-meta-group">
                    <span className="template-gallery-meta-cat">
                      {CATEGORY_LABELS[template.category] || template.category}
                    </span>
                    {template.isAtsGuaranteed ? (
                      <span
                        className="canva-a4-meta-badge canva-a4-meta-badge--safe"
                        title="Compatible con sistemas ATS"
                      >
                        ATS
                      </span>
                    ) : (
                      <span
                        className="canva-a4-meta-badge canva-a4-meta-badge--visual"
                        title="Diseño visual enfocado"
                      >
                        Visual
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
