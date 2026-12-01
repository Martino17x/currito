import {
  BookOpen,
  Briefcase,
  Code2,
  Columns2,
  FileCheck,
  LayoutTemplate,
  MoreHorizontal,
  Palette,
  Search,
  ShoppingBag,
  Sun,
  TrendingUp,
  Upload,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { TemplateCategory } from '../../templates/types';

export type CategoryFilterKey =
  | 'all'
  | TemplateCategory
  | 'two-column'
  | 'marketing'
  | 'commercial'
  | 'warm-sand';

export type CanvaHeroButtonId = CategoryFilterKey | 'upload-json' | 'more';

export interface HeroCategoryButton {
  id: CanvaHeroButtonId;
  label: string;
  icon: LucideIcon;
  bgColor: string;
  shadowClass: string;
}

export const HERO_CATEGORY_BUTTONS: HeroCategoryButton[] = [
  {
    id: 'all',
    label: 'Plantillas',
    icon: LayoutTemplate,
    bgColor: '#8b5cf6',
    shadowClass: 'canva-icon-shadow-violet',
  },
  {
    id: 'tech',
    label: 'Tech & Dev',
    icon: Code2,
    bgColor: '#3b82f6',
    shadowClass: 'canva-icon-shadow-blue',
  },
  {
    id: 'executive',
    label: 'Ejecutivo',
    icon: Briefcase,
    bgColor: '#f97316',
    shadowClass: 'canva-icon-shadow-orange',
  },
  {
    id: 'creative',
    label: 'Creativo',
    icon: Palette,
    bgColor: '#ef4444',
    shadowClass: 'canva-icon-shadow-red',
  },
  {
    id: 'ats',
    label: '100% ATS',
    icon: FileCheck,
    bgColor: '#10b981',
    shadowClass: 'canva-icon-shadow-emerald',
  },
  {
    id: 'two-column',
    label: '2 Columnas',
    icon: Columns2,
    bgColor: '#06b6d4',
    shadowClass: 'canva-icon-shadow-cyan',
  },
  {
    id: 'editorial',
    label: 'Editorial',
    icon: BookOpen,
    bgColor: '#7c3aed',
    shadowClass: 'canva-icon-shadow-purple',
  },
  {
    id: 'marketing',
    label: 'Marketing',
    icon: TrendingUp,
    bgColor: '#2563eb',
    shadowClass: 'canva-icon-shadow-blue-deep',
  },
  {
    id: 'commercial',
    label: 'Comercial',
    icon: ShoppingBag,
    bgColor: '#ec4899',
    shadowClass: 'canva-icon-shadow-pink',
  },
  {
    id: 'warm-sand',
    label: 'Warm Sand',
    icon: Sun,
    bgColor: '#d97706',
    shadowClass: 'canva-icon-shadow-amber',
  },
  {
    id: 'upload-json',
    label: 'Subir JSON',
    icon: Upload,
    bgColor: '#475569',
    shadowClass: 'canva-icon-shadow-slate',
  },
  {
    id: 'more',
    label: 'Más',
    icon: MoreHorizontal,
    bgColor: '#64748b',
    shadowClass: 'canva-icon-shadow-slate-light',
  },
];

interface CanvaHeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: CategoryFilterKey;
  onSelectCategory: (category: CategoryFilterKey) => void;
  activeViewTab: 'all' | 'templates';
  onSelectViewTab: (tab: 'all' | 'templates') => void;
  onUploadClick?: () => void;
  onMoreClick?: () => void;
}

export function CanvaHero({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  activeViewTab,
  onSelectViewTab,
  onUploadClick,
  onMoreClick,
}: CanvaHeroProps) {
  const handleButtonClick = (btnId: CanvaHeroButtonId) => {
    if (btnId === 'upload-json') {
      if (onUploadClick) onUploadClick();
    } else if (btnId === 'more') {
      if (onMoreClick) {
        onMoreClick();
      } else {
        const hub = document.getElementById('plantillas');
        if (hub) hub.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      onSelectCategory(btnId);
    }
  };

  return (
    <section className="canva-hero" aria-label="Buscador y categorías de diseño">
      <div className="canva-hero-content">
        {/* Selector de pastillas: Inicio / Plantillas */}
        <div className="canva-hero-pills" role="tablist" aria-label="Vistas principales">
          <button
            type="button"
            role="tab"
            aria-selected={activeViewTab === 'all'}
            className={`canva-hero-pill ${activeViewTab === 'all' ? 'canva-hero-pill--active' : ''}`}
            onClick={() => onSelectViewTab('all')}
          >
            Inicio
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeViewTab === 'templates'}
            className={`canva-hero-pill ${activeViewTab === 'templates' ? 'canva-hero-pill--active' : ''}`}
            onClick={() => onSelectViewTab('templates')}
          >
            Plantillas
          </button>
        </div>

        {/* Titular Tipográfico Canva Style */}
        <h1 className="canva-hero-title">
          ¿Qué vamos a diseñar hoy?
        </h1>
        <p className="canva-hero-subtitle">
          Plantillas profesionales y optimizadas para ATS. Todo local, privado y descargable en PDF.
        </p>

        {/* Gran Barra de Búsqueda Flotante */}
        <div className="canva-hero-search-wrapper">
          <div className="canva-hero-search-bar">
            <Search size={20} className="canva-hero-search-icon" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Busca plantillas, roles o tus CVs (ej. Tech, Creativo, Martino...)"
              className="canva-hero-search-input"
              aria-label="Buscar plantillas y currículums"
            />
            {searchQuery && (
              <button
                type="button"
                className="canva-hero-search-clear"
                onClick={() => onSearchChange('')}
                aria-label="Limpiar búsqueda"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {/* Fila de Iconos Circulares Grandes y Coloridos (Estilo Canva Icons) */}
        <div className="canva-hero-circles-row" role="group" aria-label="Categorías rápidas de diseño">
          {HERO_CATEGORY_BUTTONS.map((btn) => {
            const Icon = btn.icon;
            const isSelected = selectedCategory === btn.id;

            return (
              <button
                key={btn.id}
                type="button"
                className={`canva-circle-btn-item ${isSelected ? 'canva-circle-btn-item--active' : ''}`}
                onClick={() => handleButtonClick(btn.id)}
                title={btn.label}
              >
                <div
                  className={`canva-circle-icon-wrap ${btn.shadowClass} ${isSelected ? 'canva-circle-icon-wrap--active' : ''}`}
                  style={{ backgroundColor: btn.bgColor }}
                  aria-hidden="true"
                >
                  <Icon size={22} strokeWidth={2.2} />
                </div>
                <span className="canva-circle-btn-label">{btn.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
