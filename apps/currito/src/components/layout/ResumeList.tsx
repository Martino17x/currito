import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CAREER_PRESETS, resolveAvatarPath } from '../../data/careerPresets';
import { CATALOG_TEMPLATES_50, PERSONAS_50, PHOTO_PROFILES } from '../../data/templates50';
import { FONTS } from '../../lib/fonts';
import { useResumeStore } from '../../store/resumeStore';
import type { Resume, Section, TemplateId } from '../../types/resume';
import { PlusIcon, SparklesIcon } from '../ui/icons';

const TEMPLATE_LABELS: Record<TemplateId, string> = {
  modern: 'Moderna',
  classic: 'Clásica',
  minimal: 'Mínima',
  executive: 'Ejecutiva',
  creative: 'Banner Color',
  sidebar: 'Lateral Bicolor',
  'sidebar-dark': 'Columna Oscura',
  pastel: 'Pastel & Formas',
  student: 'Estudiantes / 1.er Empleo',
  academic: 'Académica (APA 7)',
  tech: 'Tech / Dev',
  timeline: 'Cronológica',
  compact: 'Compacta Pro',
  catalog: 'Catálogo 50',
};

function formatUpdated(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('es-AR', { day: '2-digit', month: 'short', year: 'numeric' });
}

function getResumePreviewMeta(resume: Resume) {
  const basics = resume.sections.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  return {
    personName: basics?.fields.name || resume.documentName || 'Tu Nombre',
    role: basics?.fields.label || 'Tu Profesión',
    photo: basics?.fields.photo ?? null,
    accent: resume.theme.accentColor || '#1e3a5f',
    fontCss: FONTS[resume.theme.fontFamily]?.css || 'sans-serif',
    templateId: resume.templateId,
  };
}

/** Miniatura visual estilo Canva para cada plantilla o CV guardado */
function CanvaMiniPoster({
  accent,
  templateId,
  personName,
  role,
  photo,
  fontCss,
}: {
  accent: string;
  templateId: TemplateId;
  personName: string;
  role: string;
  photo?: string | null;
  fontCss?: string;
}) {
  const initials = personName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const isDarkSidebar = templateId === 'sidebar-dark';
  const isSplit = templateId === 'sidebar';
  const isPastel = templateId === 'pastel';
  const isBanner = templateId === 'student' || templateId === 'creative';

  return (
    <div
      className={`canva-poster canva-poster--${templateId}`}
      style={{ '--poster-accent': accent, fontFamily: fontCss } as React.CSSProperties}
    >
      {isPastel && (
        <>
          <span className="canva-poster__blob canva-poster__blob--1" />
          <span className="canva-poster__blob canva-poster__blob--2" />
        </>
      )}

      {(isDarkSidebar || isSplit || isPastel) ? (
        <div className="canva-poster__cols">
          <div
            className="canva-poster__side"
            style={{
              background: isDarkSidebar
                ? accent
                : isPastel
                  ? `color-mix(in srgb, ${accent} 18%, #ffffff)`
                  : '#eef1f4',
              color: isDarkSidebar ? '#ffffff' : '#1e293b',
              borderLeft: isSplit ? `4px solid ${accent}` : undefined,
            }}
          >
            {photo ? (
              <img className="canva-poster__avatar-img" src={photo} alt="" />
            ) : (
              <div
                className="canva-poster__avatar"
                style={{
                  background: isDarkSidebar ? 'rgba(255,255,255,0.22)' : accent,
                  color: '#fff',
                }}
              >
                {initials}
              </div>
            )}
            <span className="canva-poster__bar canva-poster__bar--sm" />
            <span className="canva-poster__bar" />
            <span className="canva-poster__bar canva-poster__bar--xs" />
            <span className="canva-poster__bar" />
          </div>

          <div className="canva-poster__body">
            <div
              className="canva-poster__hero"
              style={{
                background: isSplit ? accent : 'transparent',
                color: isSplit ? '#ffffff' : '#0f172a',
              }}
            >
              <div className="canva-poster__name">{personName}</div>
              <div
                className="canva-poster__role"
                style={{ color: isSplit ? 'rgba(255,255,255,0.9)' : accent }}
              >
                {role}
              </div>
            </div>
            <div className="canva-poster__lines">
              <span className="canva-poster__sec-pill" style={{ background: accent }} />
              <span className="canva-poster__line" />
              <span className="canva-poster__line canva-poster__line--short" />
              <span className="canva-poster__sec-pill" style={{ background: accent }} />
              <span className="canva-poster__line" />
              <span className="canva-poster__line" />
            </div>
          </div>
        </div>
      ) : (
        <div className="canva-poster__single">
          <div
            className="canva-poster__top-banner"
            style={{
              background: isBanner
                ? `linear-gradient(135deg, ${accent}, color-mix(in srgb, ${accent} 70%, #0f172a))`
                : 'transparent',
              color: isBanner ? '#ffffff' : '#0f172a',
              borderBottom: !isBanner ? `2px solid ${accent}` : undefined,
            }}
          >
            <div>
              <div className="canva-poster__name">{personName}</div>
              <div
                className="canva-poster__role"
                style={{ color: isBanner ? 'rgba(255,255,255,0.9)' : accent }}
              >
                {role}
              </div>
            </div>
            {photo && <img className="canva-poster__avatar-img" src={photo} alt="" />}
          </div>
          <div className="canva-poster__lines">
            <span className="canva-poster__sec-pill" style={{ background: accent }} />
            <span className="canva-poster__line" />
            <span className="canva-poster__line canva-poster__line--short" />
            <span className="canva-poster__sec-pill" style={{ background: accent }} />
            <span className="canva-poster__line" />
            <span className="canva-poster__line" />
          </div>
        </div>
      )}
    </div>
  );
}

const CATEGORY_FILTERS = [
  'Todos',
  'Estudiantes',
  'Programación',
  'Arquitectura',
  'Diseño y Marketing',
  'Administración',
  'Finanzas',
  'Salud',
  'Docencia y APA 7',
];

const CATALOG_50_CATEGORIES = [
  'Todas (50)',
  'Corporativo',
  'Tech',
  'Minimalista',
  'Creativo',
  'Académico y Salud',
  'Primer Empleo',
] as const;

export function ResumeList() {
  const navigate = useNavigate();
  const resumes = useResumeStore((s) => s.resumes);
  const addResume = useResumeStore((s) => s.addResume);
  const addCareerPresetResume = useResumeStore((s) => s.addCareerPresetResume);
  const addCatalog50Resume = useResumeStore((s) => s.addCatalog50Resume);
  const duplicateResume = useResumeStore((s) => s.duplicateResume);
  const deleteResume = useResumeStore((s) => s.deleteResume);
  const setActiveResume = useResumeStore((s) => s.setActiveResume);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedBlock50, setSelectedBlock50] = useState<string>('Todas (50)');
  const [searchQuery, setSearchQuery] = useState('');

  const open = (id: string) => {
    setActiveResume(id);
    navigate(`/cv/${id}`);
  };

  const filteredPresets = CAREER_PRESETS.filter((preset) => {
    const matchesCat = selectedCategory === 'Todos' || preset.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      preset.title.toLowerCase().includes(q) ||
      preset.category.toLowerCase().includes(q) ||
      preset.role.toLowerCase().includes(q) ||
      preset.description.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const filteredCatalog50 = CATALOG_TEMPLATES_50.filter((tpl) => {
    const matchesBlock = selectedBlock50 === 'Todas (50)' || tpl.category === selectedBlock50;
    const profile = PERSONAS_50[tpl.id] ?? PHOTO_PROFILES[tpl.samplePhoto] ?? PHOTO_PROFILES['foto_01.jpg'];
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      tpl.name.toLowerCase().includes(q) ||
      tpl.category.toLowerCase().includes(q) ||
      profile.name.toLowerCase().includes(q) ||
      profile.role.toLowerCase().includes(q);
    return matchesBlock && matchesQuery;
  });

  return (
    <main className="list-page">
      {/* Hero principal */}
      <section className="canva-hero">
        <span className="canva-hero-badge">✨ ESTUDIO PROFESIONAL DE CURRÍCULUMS · ATS + APA 7</span>
        <h1>¿Qué currículum vamos a diseñar hoy?</h1>
        <p>
          Elegí una plantilla a color por profesión (Estudiantes, Programación, Arquitectura, Salud, Marketing,
          Docencia APA 7, Finanzas) o empezá desde cero con nuestro Asistente IA interactivo.
        </p>

        <div className="canva-search-bar">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar plantillas por profesión: Estudiante, Programación, Arquitectura, Salud, APA..."
            aria-label="Buscar plantillas"
          />
          <button
            type="button"
            className="btn-primary"
            data-tour="new-cv-btn"
            onClick={() => {
              const id = addResume();
              open(id);
            }}
          >
            <PlusIcon width={16} height={16} />
            Crear CV desde cero
          </button>
        </div>

        <div className="canva-chips" role="tablist" aria-label="Filtrar por rubro">
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`canva-chip ${selectedCategory === cat ? 'canva-chip--active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Catálogo visual por profesión */}
      <section className="catalog-section" data-tour="templates-gallery">
        <div className="catalog-head">
          <h2>Explorar plantillas por profesión y rubro</h2>
          <p>Hacé clic en cualquier diseño para abrirlo en el editor con foto, colores, tipografías y contenido listos.</p>
        </div>

        <div className="canva-gallery-grid">
          <button
            type="button"
            className="canva-tpl-card canva-tpl-card--blank"
            onClick={() => {
              const id = addResume();
              open(id);
            }}
          >
            <div className="canva-tpl-blank-box">
              <span className="resume-card-plus">
                <PlusIcon width={28} height={28} />
              </span>
              <strong>Crear desde cero</strong>
              <small>Hoja A4 personalizada</small>
            </div>
          </button>

          {filteredPresets.map((preset) => {
            const sample = preset.create();
            const meta = getResumePreviewMeta(sample);
            return (
              <article className="canva-tpl-card" key={preset.id}>
                <button
                  type="button"
                  className="canva-tpl-poster-btn"
                  onClick={() => {
                    const id = addCareerPresetResume(preset.id);
                    open(id);
                  }}
                  title={`Usar plantilla ${preset.title}`}
                >
                  <CanvaMiniPoster
                    accent={preset.accentColor}
                    templateId={preset.templateId}
                    personName={meta.personName}
                    role={meta.role}
                    photo={meta.photo}
                    fontCss={meta.fontCss}
                  />
                  <span className="canva-tpl-hover-cta">
                    <SparklesIcon width={14} height={14} />
                    Usar plantilla
                  </span>
                </button>
                <div className="canva-tpl-info">
                  <div className="catalog-card-top">
                    <span className="catalog-category">
                      <span
                        className="resume-card-swatch"
                        style={{ background: preset.accentColor }}
                        aria-hidden="true"
                      />
                      {preset.category}
                    </span>
                    <span className="catalog-tpl-tag">{TEMPLATE_LABELS[preset.templateId]}</span>
                  </div>
                  <h3 className="catalog-card-title">{preset.title}</h3>
                  <p className="catalog-card-desc">{preset.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Catálogo de las 50 Plantillas Dinámicas (Bloques A-E) con las 20 fotos reales */}
      <section className="catalog-section">
        <div className="catalog-head">
          <h2>Catálogo de 50 Plantillas Dinámicas (Bloques A–E)</h2>
          <p>
            50 combinaciones profesionales de estructura (Barra lateral izquierda, derecha o 1 columna), paleta
            de colores HEX, tipografías Google Fonts y las 20 fotografías reales por perfil.
          </p>
        </div>

        <div className="canva-chips" style={{ justifyContent: 'flex-start', marginBottom: '1.15rem' }}>
          {CATALOG_50_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`canva-chip ${selectedBlock50 === cat ? 'canva-chip--active' : ''}`}
              onClick={() => setSelectedBlock50(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="canva-gallery-grid">
          {filteredCatalog50.map((tpl) => {
            const profile = PERSONAS_50[tpl.id] ?? PHOTO_PROFILES[tpl.samplePhoto] ?? PHOTO_PROFILES['foto_01.jpg'];
            const isSingleCol =
              tpl.layoutClass === 'layout-single-column' ||
              tpl.layoutClass === 'header-banner' ||
              tpl.layoutClass === 'minimal-ats';
            const isRightSide =
              tpl.layoutClass === 'layout-sidebar-right' || tpl.layoutClass === 'sidebar-right';
            const isDarkSide =
              tpl.layoutClass === 'sidebar-dark' ||
              tpl.bgSidebar === '#18181B' ||
              tpl.bgSidebar === '#111827' ||
              tpl.bgSidebar === '#0F172A' ||
              tpl.bgSidebar === '#1E293B' ||
              tpl.bgSidebar === '#1E3A8A' ||
              tpl.bgSidebar === '#0F766E';
            const posterTpl: TemplateId = isSingleCol
              ? 'student'
              : isDarkSide
                ? 'sidebar-dark'
                : tpl.layoutClass === 'sidebar-pastel' || tpl.layoutClass === 'editorial-split'
                  ? 'pastel'
                  : 'sidebar';
            return (
              <article className="canva-tpl-card" key={tpl.id}>
                <button
                  type="button"
                  className="canva-tpl-poster-btn"
                  onClick={() => {
                    const id = addCatalog50Resume(tpl.id);
                    open(id);
                  }}
                  title={`Usar plantilla #${tpl.id} ${tpl.name}`}
                >
                  <CanvaMiniPoster
                    accent={tpl.colors?.accent ?? tpl.accent}
                    templateId={posterTpl}
                    personName={profile.name}
                    role={profile.role}
                    photo={tpl.showPhoto ? resolveAvatarPath(tpl.samplePhoto) : null}
                    fontCss={tpl.fontHeading}
                  />
                  <span className="canva-tpl-hover-cta">
                    <SparklesIcon width={14} height={14} />
                    Usar #{String(tpl.id).padStart(2, '0')}
                  </span>
                </button>
                <div className="canva-tpl-info">
                  <div className="catalog-card-top">
                    <span className="catalog-category">
                      <span
                        className="resume-card-swatch"
                        style={{ background: tpl.accent }}
                        aria-hidden="true"
                      />
                      #{String(tpl.id).padStart(2, '0')} · {tpl.category}
                    </span>
                    <span className="catalog-tpl-tag">
                      {isRightSide ? 'Sidebar Der.' : isSingleCol ? '1 Columna' : 'Sidebar Izq.'}
                    </span>
                  </div>
                  <h3 className="catalog-card-title">{tpl.name}</h3>
                  <p className="catalog-card-role">{profile.name} · {profile.role}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Mis proyectos guardados (Recientes) */}
      <section className="my-projects-section">
        <div className="catalog-head">
          <h2>Mis proyectos recientes ({resumes.length})</h2>
          <p>Tus currículums guardados en este navegador. Podés cambiarles el color, fuente o plantilla en cualquier momento.</p>
        </div>

        <div className="canva-gallery-grid">
          {resumes.map((r) => {
            const visibleSections = r.sections.filter((s) => s.visible).length;
            const meta = getResumePreviewMeta(r);
            return (
              <article className="canva-tpl-card" key={r.id}>
                <button type="button" className="canva-tpl-poster-btn" onClick={() => open(r.id)}>
                  <CanvaMiniPoster
                    accent={meta.accent}
                    templateId={meta.templateId}
                    personName={meta.personName}
                    role={meta.role}
                    photo={meta.photo}
                    fontCss={meta.fontCss}
                  />
                  <span className="canva-tpl-hover-cta">Abrir editor</span>
                </button>
                <div className="canva-tpl-info">
                  <div className="resume-card-badges">
                    <span
                      className="resume-card-swatch"
                      style={{ background: r.theme.accentColor }}
                      aria-hidden="true"
                    />
                    <span className="resume-card-tpl">{TEMPLATE_LABELS[r.templateId] ?? 'Moderna'}</span>
                  </div>
                  <span className="resume-card-name">{r.documentName || 'Sin nombre'}</span>
                  <span className="resume-card-meta">
                    {visibleSections} secciones · {formatUpdated(r.updatedAt)}
                  </span>
                  <div className="resume-card-actions" style={{ padding: '0.5rem 0 0' }}>
                    <button type="button" className="btn-secondary btn-small" onClick={() => open(r.id)}>
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn-secondary btn-small"
                      onClick={() => open(duplicateResume(r.id))}
                    >
                      Duplicar
                    </button>
                    <button type="button" className="btn-danger btn-small" onClick={() => deleteResume(r.id)}>
                      Borrar
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
