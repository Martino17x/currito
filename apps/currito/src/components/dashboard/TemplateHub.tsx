import { useNavigate } from 'react-router-dom';
import {
  Palette,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { getAllTemplates } from '../../templates/registry';
import type { TemplateDefinition } from '../../templates/types';
import { useResumeStore } from '../../store/resumeStore';
import { getPresetByTemplateId } from '../../data/presets';
import { RealResumeThumbnail } from '../templates/RealResumeThumbnail';
import { toast } from '../ui/Toast';
import type { CategoryFilterKey } from './CanvaHero';

interface TemplateHubProps {
  searchQuery: string;
  selectedCategory: CategoryFilterKey;
  onSelectCategory: (category: CategoryFilterKey) => void;
  onViewAll?: () => void;
}

export function TemplateHub({
  searchQuery,
  selectedCategory,
  onSelectCategory,
  onViewAll,
}: TemplateHubProps) {
  const navigate = useNavigate();
  const addResume = useResumeStore((s) => s.addResume);
  const importResume = useResumeStore((s) => s.importResume);
  const setActiveResume = useResumeStore((s) => s.setActiveResume);

  const allTemplates = getAllTemplates();

  const filteredTemplates = allTemplates.filter((tpl) => {
    // Filtrado por categoría
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'two-column') {
        if (!tpl.supportedLayouts.includes('two-column') && !tpl.supportedLayouts.includes('sidebar')) {
          return false;
        }
      } else if (selectedCategory === 'marketing') {
        if (tpl.id !== 'andrade-marketing' && !tpl.badge?.toLowerCase().includes('marketing') && tpl.category !== 'tech') {
          return false;
        }
      } else if (selectedCategory === 'commercial') {
        if (tpl.id !== 'carla-sales' && tpl.id !== 'emilia-retail' && !tpl.badge?.toLowerCase().includes('comercial') && !tpl.badge?.toLowerCase().includes('retail')) {
          return false;
        }
      } else if (selectedCategory === 'warm-sand') {
        if (tpl.id !== 'emilia-retail' && tpl.id !== 'catalina-ux' && !tpl.badge?.toLowerCase().includes('warm')) {
          return false;
        }
      } else if (tpl.category !== selectedCategory) {
        return false;
      }
    }

    // Filtrado por texto de búsqueda
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = tpl.name.toLowerCase().includes(q);
      const matchDesc = tpl.description.toLowerCase().includes(q);
      const matchCategory = tpl.category.toLowerCase().includes(q);
      const matchBadge = (tpl.badge || '').toLowerCase().includes(q);
      return matchName || matchDesc || matchCategory || matchBadge;
    }

    return true;
  });

  const handleCreateBlank = () => {
    const id = addResume();
    setActiveResume(id);
    toast.success('Nuevo currículum en blanco creado');
    navigate(`/cv/${id}`);
  };

  const handleUseTemplate = (template: TemplateDefinition) => {
    const preset = getPresetByTemplateId(template.id);
    importResume(preset);
    setActiveResume(preset.id);
    toast.success(`Plantilla "${template.name}" lista con datos de ejemplo`);
    navigate(`/cv/${preset.id}`);
  };

  const handleResetFilters = () => {
    onSelectCategory('all');
    if (onViewAll) onViewAll();
  };

  return (
    <section id="plantillas" className="canva-hub-section" aria-label="Hub de plantillas de diseño">
      <div className="canva-hub-header">
        <div className="canva-hub-top-row">
          <div className="canva-hub-title-group">
            <h2 className="canva-hub-title">Plantillas para vos</h2>
            <p className="canva-hub-subtitle">
              Diseños profesionales en formato A4 listos para personalizar, exportar en PDF y 100% privados.
            </p>
          </div>

          <button
            type="button"
            className="canva-view-all-link"
            onClick={handleResetFilters}
          >
            Ver todo
          </button>
        </div>

        {/* Quick filter pills */}
        <div className="canva-hub-filter-pills" role="tablist" aria-label="Filtros del hub">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`canva-hub-pill ${selectedCategory === 'all' ? 'canva-hub-pill--active' : ''}`}
            onClick={() => onSelectCategory('all')}
          >
            Todas
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'ats'}
            className={`canva-hub-pill ${selectedCategory === 'ats' ? 'canva-hub-pill--active' : ''}`}
            onClick={() => onSelectCategory('ats')}
          >
            <ShieldCheck size={14} />
            100% ATS
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'tech'}
            className={`canva-hub-pill ${selectedCategory === 'tech' ? 'canva-hub-pill--active' : ''}`}
            onClick={() => onSelectCategory('tech')}
          >
            Tech & Dev
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'executive'}
            className={`canva-hub-pill ${selectedCategory === 'executive' ? 'canva-hub-pill--active' : ''}`}
            onClick={() => onSelectCategory('executive')}
          >
            Ejecutivas
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'creative'}
            className={`canva-hub-pill ${selectedCategory === 'creative' ? 'canva-hub-pill--active' : ''}`}
            onClick={() => onSelectCategory('creative')}
          >
            Creativas
          </button>
        </div>
      </div>

      {/* Grid Visual de Plantillas Estilo Canva Puro A4 */}
      {filteredTemplates.length === 0 ? (
        <div className="canva-hub-empty">
          <p className="canva-hub-empty-text">
            No encontramos plantillas que coincidan con &quot;{searchQuery}&quot;.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-small"
            onClick={() => onSelectCategory('all')}
          >
            Ver todas las plantillas
          </button>
        </div>
      ) : (
        <div className="canva-hub-a4-grid">
          {/* Primera tarjeta: + Crear de cero (Hoja en blanco) */}
          <div
            className="canva-a4-card canva-a4-card--blank"
            onClick={handleCreateBlank}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCreateBlank();
              }
            }}
            aria-label="Crear nuevo currículum en blanco desde cero"
          >
            <div className="canva-a4-blank-sheet">
              <div className="canva-a4-blank-content">
                <div className="canva-a4-blank-icon-wrap" aria-hidden="true">
                  <Plus size={28} strokeWidth={2.2} />
                </div>
                <span className="canva-a4-blank-title">Crear de cero</span>
                <span className="canva-a4-blank-sub">Hoja en blanco A4</span>
              </div>
            </div>
            <div className="canva-a4-meta-row">
              <span className="canva-a4-meta-name">En blanco</span>
            </div>
          </div>

          {/* Tarjetas Visuales Puras de Plantillas en Proporción A4 */}
          {filteredTemplates.map((template) => {
            return (
              <article
                key={template.id}
                className="canva-a4-card"
                onClick={() => handleUseTemplate(template)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleUseTemplate(template);
                  }
                }}
                aria-label={`Personalizar plantilla ${template.name}`}
              >
                {/* Hoja A4 con Documento Real Renderizado a Micro-escala */}
                <div className="canva-a4-sheet-wrapper">
                  <div className="canva-a4-sheet">
                    <RealResumeThumbnail resume={getPresetByTemplateId(template.id)} />
                  </div>

                  {/* Hover Overlay Elegante estilo Canva */}
                  <div className="canva-a4-hover-overlay" aria-hidden="true">
                    <div className="canva-a4-hover-top">
                      <span className="canva-a4-hover-name">{template.name}</span>
                      <div className="canva-a4-hover-badges">
                        {template.badge && (
                          <span className="canva-a4-hover-badge-tag">{template.badge}</span>
                        )}
                        {template.isAtsGuaranteed ? (
                          <span className="canva-a4-hover-ats canva-a4-hover-ats--safe">
                            <ShieldCheck size={12} /> ATS Safe
                          </span>
                        ) : (
                          <span className="canva-a4-hover-ats canva-a4-hover-ats--visual">
                            <Palette size={12} /> Visual
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="canva-a4-hover-cta">
                      <span className="canva-a4-hover-pill">
                        <Plus size={15} strokeWidth={2.5} />
                        Personalizar plantilla
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Minimalista de la Tarjeta */}
                <div className="canva-a4-meta-row">
                  <span className="canva-a4-meta-name" title={template.name}>{template.name}</span>
                  <div className="canva-a4-meta-badges">
                    {template.badge && (
                      <span className="canva-a4-meta-badge canva-a4-meta-badge--category" title={template.badge}>
                        {template.badge}
                      </span>
                    )}
                    {template.isAtsGuaranteed ? (
                      <span className="canva-a4-meta-badge canva-a4-meta-badge--safe" title="Compatible con sistemas ATS">
                        ATS
                      </span>
                    ) : (
                      <span className="canva-a4-meta-badge canva-a4-meta-badge--visual" title="Diseño visual enfocado">
                        Visual
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
