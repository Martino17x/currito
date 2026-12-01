import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Folder,
  Home,
  LayoutTemplate,
  Palette,
  Plus,
  FileText,
  FilePlus,
  Briefcase,
  Code2,
} from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { useUiStore } from '../../store/uiStore';
import { toast } from '../ui/Toast';

export function NavRail() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showCreateMenu, setShowCreateMenu] = useState(false);

  const addResume = useResumeStore((s) => s.addResume);
  const addCommercialSampleResume = useResumeStore((s) => s.addCommercialSampleResume);
  const setActiveResume = useResumeStore((s) => s.setActiveResume);
  const setShowThemePanel = useUiStore((s) => s.setShowThemePanel);

  const isHome = location.pathname === '/';
  const isBuilder = location.pathname.startsWith('/cv/');

  const handleNavClick = (target: 'home' | 'resumes' | 'templates' | 'brand') => {
    if (target === 'home') {
      if (!isHome) {
        navigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (target === 'resumes') {
      if (!isHome) {
        navigate('/#mis-cvs');
      } else {
        const el = document.getElementById('mis-cvs');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 200, behavior: 'smooth' });
      }
    } else if (target === 'templates') {
      if (!isHome) {
        navigate('/#plantillas');
      } else {
        const el = document.getElementById('plantillas');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (target === 'brand') {
      if (isBuilder) {
        setShowThemePanel(true);
      } else {
        // En el dashboard, scrolleamos o informamos
        toast.info('Personalizá el estilo y colores abriendo cualquiera de tus CVs.');
      }
    }
  };

  const handleCreateBlank = () => {
    setShowCreateMenu(false);
    const id = addResume();
    setActiveResume(id);
    toast.success('Nuevo CV creado');
    navigate(`/cv/${id}`);
  };

  const handleCreateTech = () => {
    setShowCreateMenu(false);
    const id = addResume('CV Developer / Tech', 'tech-developer');
    setActiveResume(id);
    toast.success('CV Tech creado con plantilla especializada');
    navigate(`/cv/${id}`);
  };

  const handleCreateCommercial = () => {
    setShowCreateMenu(false);
    const id = addCommercialSampleResume();
    setActiveResume(id);
    toast.success('CV Comercial de ejemplo cargado');
    navigate(`/cv/${id}`);
  };

  return (
    <>
      <aside className="canva-nav-rail" aria-label="Navegación principal">
        {/* Top Logo / Isotipo */}
        <div className="nav-rail-top">
          <button
            type="button"
            className="nav-rail-logo-btn"
            onClick={() => handleNavClick('home')}
            title="Currito — Inicio"
            aria-label="Ir al inicio de Currito"
          >
            <div className="nav-rail-logo-badge">
              <FileText size={18} strokeWidth={2.2} />
            </div>
            <span className="nav-rail-logo-text">Currito</span>
          </button>

          {/* Botón "+ Crear" Canva Style */}
          <div className="nav-rail-create-wrap">
            <button
              type="button"
              className="nav-rail-create-btn"
              onClick={() => setShowCreateMenu(!showCreateMenu)}
              aria-expanded={showCreateMenu}
              aria-haspopup="menu"
              title="Crear un nuevo CV"
            >
              <Plus size={18} strokeWidth={2.5} className="nav-rail-create-icon" />
              <span className="nav-rail-create-label">Crear</span>
            </button>

            {/* Menú flotante de Creación Rápida */}
            {showCreateMenu && (
              <>
                <div
                  className="nav-rail-menu-backdrop"
                  onClick={() => setShowCreateMenu(false)}
                  aria-hidden="true"
                />
                <div className="nav-rail-create-menu" role="menu">
                  <div className="nav-rail-menu-header">Crear nuevo diseño</div>
                  <button
                    type="button"
                    role="menuitem"
                    className="nav-rail-menu-item"
                    onClick={handleCreateBlank}
                  >
                    <div className="nav-rail-menu-item-icon nav-rail-menu-item-icon--blank">
                      <FilePlus size={16} />
                    </div>
                    <div>
                      <div className="nav-rail-menu-item-title">CV en blanco</div>
                      <div className="nav-rail-menu-item-sub">Plantilla moderna estándar</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    className="nav-rail-menu-item"
                    onClick={handleCreateTech}
                  >
                    <div className="nav-rail-menu-item-icon nav-rail-menu-item-icon--tech">
                      <Code2 size={16} />
                    </div>
                    <div>
                      <div className="nav-rail-menu-item-title">CV Tech / Developer</div>
                      <div className="nav-rail-menu-item-sub">Stack técnico destacado</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    className="nav-rail-menu-item"
                    onClick={handleCreateCommercial}
                  >
                    <div className="nav-rail-menu-item-icon nav-rail-menu-item-icon--sample">
                      <Briefcase size={16} />
                    </div>
                    <div>
                      <div className="nav-rail-menu-item-title">Ejemplo comercial</div>
                      <div className="nav-rail-menu-item-sub">Con datos precargados</div>
                    </div>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="nav-rail-items">
          <button
            type="button"
            className={`nav-rail-item ${isHome ? 'nav-rail-item--active' : ''}`}
            onClick={() => handleNavClick('home')}
            title="Inicio"
          >
            <div className="nav-rail-item-icon">
              <Home size={19} />
            </div>
            <span className="nav-rail-item-text">Inicio</span>
          </button>

          <button
            type="button"
            className="nav-rail-item"
            onClick={() => handleNavClick('resumes')}
            title="Mis CVs y Proyectos"
          >
            <div className="nav-rail-item-icon">
              <Folder size={19} />
            </div>
            <span className="nav-rail-item-text">Mis CVs</span>
          </button>

          <button
            type="button"
            className="nav-rail-item"
            onClick={() => handleNavClick('templates')}
            title="Explorar Plantillas"
          >
            <div className="nav-rail-item-icon">
              <LayoutTemplate size={19} />
            </div>
            <span className="nav-rail-item-text">Plantillas</span>
          </button>

          <button
            type="button"
            className={`nav-rail-item ${isBuilder ? 'nav-rail-item--interactive' : ''}`}
            onClick={() => handleNavClick('brand')}
            title="Estilos y Marca"
          >
            <div className="nav-rail-item-icon">
              <Palette size={19} />
            </div>
            <span className="nav-rail-item-text">Estilos</span>
          </button>
        </nav>

        {/* Bottom User Profile */}
        <div className="nav-rail-bottom">
          <div
            className="nav-rail-user-avatar"
            title="Modo local activo · 100% privado en tu navegador"
            aria-label="Perfil de usuario local"
          >
            <span className="nav-rail-avatar-letter">M</span>
            <span className="nav-rail-status-dot" title="Almacenamiento local activo" />
          </div>
        </div>
      </aside>
    </>
  );
}
