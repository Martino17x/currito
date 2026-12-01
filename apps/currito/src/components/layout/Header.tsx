import { matchPath, useLocation, useNavigate } from 'react-router-dom';
import { DEFAULT_THEME } from '../../data/defaults';
import { CATALOG_TEMPLATES_50 } from '../../data/templates50';
import { useResumeStore } from '../../store/resumeStore';
import { useUiStore } from '../../store/uiStore';
import type { TemplateId } from '../../types/resume';
import { Select } from '../ui/Select';
import { MoonIcon, PaletteIcon, ScanSearchIcon, SunIcon } from '../ui/icons';

const TEMPLATE_OPTIONS: { value: string; label: string }[] = [
  { value: 'default', label: 'Predeterminada' },
  { value: 'sidebar', label: 'Lateral Bicolor' },
  { value: 'sidebar-dark', label: 'Columna Oscura' },
  { value: 'pastel', label: 'Pastel & Formas' },
  { value: 'student', label: 'Estudiantes / 1.er Empleo' },
  { value: 'creative', label: 'Banner Color' },
  { value: 'academic', label: 'Académica (APA 7)' },
  { value: 'tech', label: 'Tech / Developer' },
  { value: 'timeline', label: 'Cronológica (Timeline)' },
  { value: 'compact', label: 'Compacta Pro' },
  { value: 'modern', label: 'Moderna' },
  { value: 'executive', label: 'Ejecutiva' },
  { value: 'classic', label: 'Clásica' },
  { value: 'minimal', label: 'Mínima' },
  ...CATALOG_TEMPLATES_50.map((t) => ({
    value: `cat:${t.id}`,
    label: `#${String(t.id).padStart(2, '0')} ${t.name} (${t.category})`,
  })),
];

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  // Determinístico: matchea la URL contra el patrón del editor. useParams() fuera
  // de una <Route> hija no garantiza ver el param en todas las versiones del router.
  const match = matchPath('/cv/:resumeId', location.pathname);
  const resumeId = match?.params.resumeId;
  const resumes = useResumeStore((s) => s.resumes);
  const renameResume = useResumeStore((s) => s.renameResume);
  const setTemplate = useResumeStore((s) => s.setTemplate);
  const updateTheme = useResumeStore((s) => s.updateTheme);
  const applyCatalog50ToResume = useResumeStore((s) => s.applyCatalog50ToResume);
  const setShowThemePanel = useUiStore((s) => s.setShowThemePanel);
  const setShowAtsPanel = useUiStore((s) => s.setShowAtsPanel);
  const colorMode = useUiStore((s) => s.colorMode);
  const toggleColorMode = useUiStore((s) => s.toggleColorMode);

  // En la página principal el header es mínimo: solo identidad. Las herramientas
  // de edición (selector de CV, nombre, plantilla, Tema/ATS) viven en el builder.
  const resume = resumeId ? resumes.find((r) => r.id === resumeId) : undefined;
  const isBuilder = !!resume;

  const isDefaultStyle =
    !!resume &&
    resume.templateId === 'modern' &&
    resume.theme.accentColor === DEFAULT_THEME.accentColor &&
    resume.theme.fontFamily === DEFAULT_THEME.fontFamily &&
    resume.theme.baseFontSize === DEFAULT_THEME.baseFontSize &&
    resume.theme.headingScale === DEFAULT_THEME.headingScale &&
    resume.theme.spacing === DEFAULT_THEME.spacing &&
    resume.theme.headerStyle === DEFAULT_THEME.headerStyle &&
    resume.theme.nameUppercase === DEFAULT_THEME.nameUppercase &&
    resume.theme.contactLabels === DEFAULT_THEME.contactLabels;

  const handleTemplateChange = (v: string) => {
    if (!resume) return;
    if (v === 'default') {
      // Vuelve al estilo original: plantilla moderna + tema por defecto completo.
      setTemplate(resume.id, 'modern');
      updateTheme(resume.id, () => ({ ...DEFAULT_THEME }));
      return;
    }
    if (v.startsWith('cat:')) {
      const catId = Number(v.slice(4));
      applyCatalog50ToResume(resume.id, catId);
      return;
    }
    setTemplate(resume.id, v as TemplateId);
  };

  const currentTemplateValue = !resume
    ? 'default'
    : isDefaultStyle
      ? 'default'
      : resume.templateId === 'catalog' && resume.theme.catalogId
        ? `cat:${resume.theme.catalogId}`
        : resume.templateId;

  return (
    <header className={`app-header ${isBuilder ? 'app-header--builder' : 'app-header--list'}`}>
      <div className="header-brand">
        <button type="button" className="logo" onClick={() => navigate('/')} title="Volver a tus CVs">
          <span className="logo-mark" aria-hidden="true" />
          Currito
        </button>
        {!isBuilder && <span className="header-tagline">Editor de CV compatibles con ATS · 100% local</span>}
      </div>

      {isBuilder && (
        <>
          <span className="header-sep" aria-hidden="true" />

          <Select
            className="select--sm header-cv"
            options={resumes.map((r) => ({ value: r.id, label: r.documentName || 'Sin nombre' }))}
            value={resume.id}
            onChange={(id) => navigate(`/cv/${id}`)}
            ariaLabel="Elegí otro CV"
          />

          <input
            className="doc-name-input"
            value={resume.documentName}
            onChange={(e) => renameResume(resume.id, e.target.value)}
            aria-label="Nombre del documento"
            placeholder="Nombre del CV"
            data-tour="doc-name"
          />

          <span className="header-sep" aria-hidden="true" />

          <div data-tour="template-select">
            <Select
              className="select--sm header-template"
              options={TEMPLATE_OPTIONS}
              value={currentTemplateValue}
              onChange={handleTemplateChange}
              ariaLabel="Plantilla"
              placeholder="Plantilla"
            />
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="btn-secondary"
              data-tour="theme-btn"
              onClick={() => setShowThemePanel(true)}
              aria-haspopup="dialog"
            >
              <PaletteIcon width={15} height={15} />
              Tema
            </button>
            <button
              type="button"
              className="btn-secondary"
              data-tour="ats-btn"
              onClick={() => setShowAtsPanel(true)}
              aria-haspopup="dialog"
            >
              <ScanSearchIcon width={15} height={15} />
              ATS
            </button>
            <button
              type="button"
              className="btn-secondary btn-theme-toggle"
              onClick={toggleColorMode}
              title={colorMode === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              aria-label={colorMode === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {colorMode === 'dark' ? <SunIcon width={15} height={15} /> : <MoonIcon width={15} height={15} />}
            </button>
          </div>
        </>
      )}

      {!isBuilder && (
        <div className="header-actions">
          <button
            type="button"
            className="btn-secondary btn-theme-toggle"
            onClick={toggleColorMode}
            title={colorMode === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            aria-label={colorMode === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          >
            {colorMode === 'dark' ? <SunIcon width={15} height={15} /> : <MoonIcon width={15} height={15} />}
            <span>{colorMode === 'dark' ? 'Modo claro' : 'Modo oscuro'}</span>
          </button>
        </div>
      )}
    </header>
  );
}
