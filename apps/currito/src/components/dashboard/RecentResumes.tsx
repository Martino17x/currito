import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Code,
  Copy,
  FileDown,
  MoreVertical,
  Pencil,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { getTemplate } from '../../templates/registry';
import type { Resume } from '../../types/resume';
import { exportPdf } from '../../lib/exportPdf';
import { importResumeFile } from '../../lib/exportJson';
import { ExportJsonModal } from '../panels/ExportJsonModal';
import { RealResumeThumbnail } from '../templates/RealResumeThumbnail';
import { toast } from '../ui/Toast';
import type { CategoryFilterKey } from './CanvaHero';

function formatRelativeOrDate(iso: string): string {
  if (!iso) return '';
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 1) return 'Recién';
  if (diffMinutes < 60) return `Hace ${diffMinutes} min`;
  if (diffHours < 24) return `Hace ${diffHours} h`;
  if (diffDays === 1) return 'Ayer';
  if (diffDays < 7) return `Hace ${diffDays} días`;

  return date.toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function getCandidateName(resume: Resume): string {
  const basics = resume.sections.find((s) => s.type === 'basics');
  if (basics && 'fields' in basics && typeof basics.fields === 'object' && basics.fields) {
    const name = (basics.fields as { name?: string }).name;
    if (name?.trim()) return name.trim();
  }
  return '';
}

interface RecentResumesProps {
  searchQuery: string;
  selectedCategory: CategoryFilterKey;
  onClearFilters: () => void;
  onViewAll?: () => void;
}

export function RecentResumes({
  searchQuery,
  selectedCategory,
  onClearFilters,
  onViewAll,
}: RecentResumesProps) {
  const navigate = useNavigate();
  const resumes = useResumeStore((s) => s.resumes);
  const addResume = useResumeStore((s) => s.addResume);
  const duplicateResume = useResumeStore((s) => s.duplicateResume);
  const deleteResume = useResumeStore((s) => s.deleteResume);
  const setActiveResume = useResumeStore((s) => s.setActiveResume);
  const importResume = useResumeStore((s) => s.importResume);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [exportingPdfId, setExportingPdfId] = useState<string | null>(null);
  const [jsonModalResume, setJsonModalResume] = useState<Resume | null>(null);

  // Cerrar menú contextual al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = () => setMenuOpenId(null);
    if (menuOpenId) {
      window.addEventListener('click', handleClickOutside);
      return () => window.removeEventListener('click', handleClickOutside);
    }
  }, [menuOpenId]);

  const openResume = (id: string) => {
    setActiveResume(id);
    navigate(`/cv/${id}`);
  };

  const handleCreateNew = () => {
    const id = addResume();
    toast.success('Nuevo CV creado');
    openResume(id);
  };

  const handleDuplicate = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setMenuOpenId(null);
    const newId = duplicateResume(id);
    toast.success('CV duplicado correctamente');
    openResume(newId);
  };

  const handleDeleteConfirm = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    deleteResume(id);
    setDeleteConfirmId(null);
    setMenuOpenId(null);
    toast.info('CV eliminado');
  };

  const handleExportPdf = (e: React.MouseEvent, resume: Resume) => {
    e.stopPropagation();
    setMenuOpenId(null);
    if (exportingPdfId) return;
    setExportingPdfId(resume.id);
    toast.info('Preparando vista de impresión para PDF…');
    exportPdf(resume, {
      onDone: () => setExportingPdfId(null),
      onError: () => {
        setExportingPdfId(null);
        toast.error('No se pudo generar la vista previa de impresión.');
      },
    });
  };

  const handleExportJson = (e: React.MouseEvent, resume: Resume) => {
    e.stopPropagation();
    setMenuOpenId(null);
    setJsonModalResume(resume);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const imported = await importResumeFile(file);
      importResume(imported);
      toast.success(`CV "${imported.documentName}" importado correctamente`);
      openResume(imported.id);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al importar el archivo JSON.');
    } finally {
      e.target.value = '';
    }
  };

  // Filtrado reactivo de CVs según búsqueda o categoría
  const filteredResumes = resumes.filter((r) => {
    // Filtrado por categoría si la plantilla del CV coincide
    if (selectedCategory !== 'all') {
      const tpl = getTemplate(r.templateId);
      if (!tpl) return false;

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
      const matchDocName = r.documentName.toLowerCase().includes(q);
      const matchCand = getCandidateName(r).toLowerCase().includes(q);
      const matchTpl = (getTemplate(r.templateId)?.name || '').toLowerCase().includes(q);
      return matchDocName || matchCand || matchTpl;
    }

    return true;
  });

  return (
    <section id="mis-cvs" className="canva-recent-section" aria-label="Tus diseños de currículum">
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        style={{ display: 'none' }}
        onChange={handleFileChange}
        aria-hidden="true"
      />

      <div className="canva-recent-header">
        <div className="canva-recent-title-group">
          <h2 className="canva-recent-title">Seguir diseñando</h2>
          <p className="canva-recent-subtitle">
            Tus proyectos recientes y documentos guardados localmente.
          </p>
        </div>

        <div className="canva-recent-actions">
          {onViewAll ? (
            <button
              type="button"
              className="canva-view-all-link"
              onClick={onViewAll}
            >
              Ver todo
            </button>
          ) : (
            <a
              href="#plantillas"
              className="canva-view-all-link"
              onClick={(e) => {
                e.preventDefault();
                const hub = document.getElementById('plantillas');
                if (hub) hub.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Ver todo
            </a>
          )}
          <button
            type="button"
            className="btn btn-secondary btn-small"
            onClick={() => fileInputRef.current?.click()}
            title="Importar CV desde un archivo JSON"
          >
            <Upload size={14} />
            <span>Importar JSON</span>
          </button>
          <button
            type="button"
            className="btn btn-primary btn-small canva-quick-create-btn"
            onClick={handleCreateNew}
          >
            <Plus size={14} strokeWidth={2.5} />
            <span>Nuevo CV</span>
          </button>
        </div>
      </div>

      {/* Grid de Tarjetas de CVs */}
      <div className="canva-recent-grid">
        {/* Tarjeta de Crear Nuevo */}
        <div
          className="canva-create-card"
          onClick={handleCreateNew}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleCreateNew();
            }
          }}
          aria-label="Crear nuevo currículum en blanco"
        >
          <div className="canva-create-card-inner">
            <div className="canva-create-icon-wrap">
              <Plus size={24} strokeWidth={2.5} />
            </div>
            <span className="canva-create-card-title">Crear CV en blanco</span>
            <span className="canva-create-card-sub">Empezar desde cero</span>
          </div>
        </div>

        {/* Tarjetas de CVs existentes */}
        {filteredResumes.map((resume) => {
          const tpl = getTemplate(resume.templateId);
          const candidateName = getCandidateName(resume);
          const isDeleting = deleteConfirmId === resume.id;
          const isExportingThisPdf = exportingPdfId === resume.id;
          const isMenuOpen = menuOpenId === resume.id;

          return (
            <article
              key={resume.id}
              className="canva-cv-card"
              onClick={() => openResume(resume.id)}
            >
              {/* Miniatura hiper-realista del documento real del usuario */}
              <div className="canva-cv-thumb-container">
                <RealResumeThumbnail resume={resume} />

                {/* Hover overlay con botón de edición */}
                <div className="canva-cv-thumb-hover-overlay" aria-hidden="true">
                  <span className="canva-cv-hover-edit-pill">
                    <Pencil size={13} />
                    Editar diseño
                  </span>
                </div>
              </div>

              {/* Contenido y Metadata */}
              <div className="canva-cv-card-body">
                <div className="canva-cv-card-top">
                  <h3
                    className="canva-cv-card-title"
                    title={resume.documentName}
                  >
                    {resume.documentName || 'Curriculum vitae CV'}
                  </h3>
                  {candidateName && (
                    <p className="canva-cv-candidate-name">{candidateName}</p>
                  )}
                </div>

                {/* Fila Inferior con Icono/Badge de color + A4 · Editado hace X + Menú 3 puntos */}
                <div className="canva-cv-card-footer-row">
                  <div className="canva-cv-footer-left">
                    <span
                      className="canva-cv-color-dot"
                      style={{ backgroundColor: resume.theme.accentColor || '#6366f1' }}
                      title={`Color de acento: ${resume.theme.accentColor}`}
                      aria-hidden="true"
                    />
                    <span className="canva-cv-footer-meta">
                      A4 · {tpl?.name ?? 'Moderna'} · {formatRelativeOrDate(resume.updatedAt)}
                    </span>
                  </div>

                  {/* Botón Menú 3 Puntos Canva Style */}
                  <div className="canva-cv-menu-wrap" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className="canva-cv-dots-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setMenuOpenId(isMenuOpen ? null : resume.id);
                      }}
                      title="Opciones del diseño"
                      aria-label={`Opciones de ${resume.documentName}`}
                      aria-expanded={isMenuOpen}
                    >
                      <MoreVertical size={16} />
                    </button>

                    {/* Menú Dropdown de Opciones */}
                    {isMenuOpen && (
                      <div className="canva-cv-dropdown-menu" role="menu">
                        <button
                          type="button"
                          role="menuitem"
                          className="canva-cv-dropdown-item"
                          onClick={() => openResume(resume.id)}
                        >
                          <Pencil size={14} />
                          <span>Editar</span>
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          className="canva-cv-dropdown-item"
                          onClick={(e) => handleDuplicate(e, resume.id)}
                        >
                          <Copy size={14} />
                          <span>Duplicar</span>
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          className="canva-cv-dropdown-item"
                          onClick={(e) => handleExportPdf(e, resume)}
                          disabled={isExportingThisPdf}
                        >
                          <FileDown size={14} />
                          <span>Descargar PDF</span>
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          className="canva-cv-dropdown-item"
                          onClick={(e) => handleExportJson(e, resume)}
                        >
                          <Code size={14} />
                          <span>Exportar JSON</span>
                        </button>
                        <div className="canva-cv-dropdown-divider" />
                        <button
                          type="button"
                          role="menuitem"
                          className="canva-cv-dropdown-item canva-cv-dropdown-item--danger"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeleteConfirmId(resume.id);
                            setMenuOpenId(null);
                          }}
                        >
                          <Trash2 size={14} />
                          <span>Eliminar</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Prompt de confirmación de borrado */}
                {isDeleting && (
                  <div
                    className="canva-cv-delete-prompt"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="canva-cv-delete-prompt-head">
                      <AlertTriangle size={14} className="canva-cv-delete-icon" />
                      <span>¿Eliminar este CV?</span>
                    </div>
                    <div className="canva-cv-delete-prompt-btns">
                      <button
                        type="button"
                        className="btn btn-secondary btn-small"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteConfirmId(null);
                        }}
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-small"
                        onClick={(e) => handleDeleteConfirm(e, resume.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Si no hay resultados de búsqueda en Mis CVs */}
      {filteredResumes.length === 0 && resumes.length > 0 && (
        <div className="canva-recent-empty">
          <p>No encontramos currículums con el criterio &quot;{searchQuery}&quot;.</p>
          <button
            type="button"
            className="btn btn-secondary btn-small"
            onClick={onClearFilters}
          >
            Limpiar filtros
          </button>
        </div>
      )}

      {/* Modal de exportar JSON si está abierto */}
      {jsonModalResume && (
        <ExportJsonModal
          resume={jsonModalResume}
          onClose={() => setJsonModalResume(null)}
        />
      )}
    </section>
  );
}
