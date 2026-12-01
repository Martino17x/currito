import { useRef, useState } from 'react';
import {
  Code,
  Columns2,
  FileDown,
  LayoutTemplate,
  Maximize2,
  Minus,
  Palette,
  Plus,
  Printer,
  Rows,
  Upload,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { FONTS, FONT_IDS } from '../../lib/fonts';
import { useResumeStore } from '../../store/resumeStore';
import { useUiStore } from '../../store/uiStore';
import { getTemplate } from '../../templates/registry';
import type { Resume } from '../../types/resume';
import type { SpacingPreset } from '../../types/theme';

const DESIGN_SWATCHES = [
  { label: 'Teal Currito', value: '#0f766e' },
  { label: 'Índigo Canva', value: '#7c3aed' },
  { label: 'Azul Marino', value: '#1e3a5f' },
  { label: 'Pizarra / Slate', value: '#334155' },
  { label: 'Verde Bosque', value: '#065f46' },
  { label: 'Borgoña / Crimson', value: '#831843' },
  { label: 'Peach / Sand', value: '#d49b78' },
  { label: 'Ámbar Cálido', value: '#d97706' },
  { label: 'Carbón Neutro', value: '#262626' },
];

export interface CanvasFloatingToolbarProps {
  resume: Resume;
  effectiveZoom: number;
  fitZoom: number;
  exportingPdf: boolean;
  onExportPdf: () => void;
  onOpenJsonModal: () => void;
  onImportFile: (file: File) => void;
}

export function CanvasFloatingToolbar({
  resume,
  effectiveZoom,
  fitZoom,
  exportingPdf,
  onExportPdf,
  onOpenJsonModal,
  onImportFile,
}: CanvasFloatingToolbarProps) {
  const updateTheme = useResumeStore((s) => s.updateTheme);
  const zoom = useUiStore((s) => s.zoom);
  const setZoom = useUiStore((s) => s.setZoom);
  const setShowTemplateGallery = useUiStore((s) => s.setShowTemplateGallery);

  const [colorPopoverOpen, setColorPopoverOpen] = useState(false);
  const [fontPopoverOpen, setFontPopoverOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const theme = resume.theme;
  const currentTemplate = getTemplate(resume.templateId);

  const setField = (patch: Partial<typeof theme>) => {
    updateTheme(resume.id, (th) => ({ ...th, ...patch }));
  };

  const handleStepFontSize = (delta: number) => {
    const current = theme.baseFontSize || 10;
    const next = Math.max(8, Math.min(14, Math.round((current + delta) * 2) / 2));
    setField({ baseFontSize: next });
  };

  const handleZoomDelta = (delta: number) => {
    const current = zoom ?? effectiveZoom;
    const next = Math.max(0.3, Math.min(1.5, Math.round((current + delta) * 20) / 20));
    setZoom(next);
  };

  const handleZoomFit = () => {
    setZoom(fitZoom);
  };

  const handleSelectSpacing = (spacing: SpacingPreset) => {
    setField({ spacing });
  };

  const handleToggleColumns = () => {
    setField({ columns: theme.columns === 1 ? 2 : 1 });
  };

  return (
    <nav className="canvas-floating-toolbar" aria-label="Herramientas del editor de currículum">
      {/* 1. Selector de Plantilla Visual */}
      <div className="cft-group">
        <button
          type="button"
          className="cft-btn cft-btn--pill cft-btn--primary-tint"
          onClick={() => setShowTemplateGallery(true)}
          title="Abrir galería de 15 plantillas de diseño"
          aria-label="Plantilla activa"
        >
          <LayoutTemplate size={14} className="cft-icon" />
          <span className="cft-label-truncate">{currentTemplate?.name || 'Plantillas'}</span>
        </button>
      </div>

      <div className="cft-divider" aria-hidden="true" />

      {/* 2. Selector de Tipografía */}
      <div className="cft-group cft-popover-anchor">
        <button
          type="button"
          className="cft-btn cft-btn--select"
          onClick={() => setFontPopoverOpen(!fontPopoverOpen)}
          title="Cambiar familia tipográfica"
          aria-haspopup="listbox"
          aria-expanded={fontPopoverOpen}
        >
          <span className="cft-font-preview" style={{ fontFamily: FONTS[theme.fontFamily]?.css }}>
            {FONTS[theme.fontFamily]?.label || 'Tipografía'}
          </span>
        </button>

        {fontPopoverOpen && (
          <>
            <div className="cft-backdrop" onClick={() => setFontPopoverOpen(false)} aria-hidden="true" />
            <div className="cft-dropdown cft-dropdown--font" role="listbox" aria-label="Tipografías disponibles">
              <div className="cft-dropdown-header">Tipografías</div>
              <div className="cft-dropdown-list">
                {FONT_IDS.map((fontId) => {
                  const meta = FONTS[fontId];
                  const isSelected = theme.fontFamily === fontId;
                  return (
                    <button
                      key={fontId}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`cft-font-option ${isSelected ? 'cft-font-option--selected' : ''}`}
                      onClick={() => {
                        setField({ fontFamily: fontId });
                        setFontPopoverOpen(false);
                      }}
                    >
                      <span className="cft-font-option-label" style={{ fontFamily: meta.css }}>
                        {meta.label}
                      </span>
                      {meta.safe && <span className="cft-badge-ats">ATS</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>

      {/* 3. Stepper de Tamaño de Fuente */}
      <div className="cft-group cft-stepper" role="group" aria-label="Tamaño de letra">
        <button
          type="button"
          className="cft-stepper-btn"
          onClick={() => handleStepFontSize(-0.5)}
          title="Reducir tamaño de fuente"
          aria-label="Reducir fuente"
        >
          <Minus size={12} />
        </button>
        <span className="cft-stepper-value" title={`Tamaño base: ${theme.baseFontSize}pt`}>
          {theme.baseFontSize} pt
        </span>
        <button
          type="button"
          className="cft-stepper-btn"
          onClick={() => handleStepFontSize(0.5)}
          title="Aumentar tamaño de fuente"
          aria-label="Aumentar fuente"
        >
          <Plus size={12} />
        </button>
      </div>

      <div className="cft-divider" aria-hidden="true" />

      {/* 4. Selector de Color de Acento */}
      <div className="cft-group cft-popover-anchor">
        <button
          type="button"
          className="cft-btn cft-btn--color"
          onClick={() => setColorPopoverOpen(!colorPopoverOpen)}
          title="Color de acento del CV"
          aria-haspopup="dialog"
          aria-expanded={colorPopoverOpen}
        >
          <span
            className="cft-color-dot"
            style={{ backgroundColor: theme.accentColor }}
            aria-hidden="true"
          />
          <Palette size={13} className="cft-icon-muted" />
        </button>

        {colorPopoverOpen && (
          <>
            <div className="cft-backdrop" onClick={() => setColorPopoverOpen(false)} aria-hidden="true" />
            <div className="cft-dropdown cft-dropdown--color" role="dialog" aria-label="Paleta de colores">
              <div className="cft-dropdown-header">Color de acento</div>
              <div className="cft-swatches-grid">
                {DESIGN_SWATCHES.map((swatch) => {
                  const isSelected = theme.accentColor.toLowerCase() === swatch.value.toLowerCase();
                  return (
                    <button
                      key={swatch.value}
                      type="button"
                      className={`cft-swatch-circle ${isSelected ? 'cft-swatch-circle--selected' : ''}`}
                      style={{ backgroundColor: swatch.value }}
                      title={swatch.label}
                      onClick={() => {
                        setField({ accentColor: swatch.value });
                        setColorPopoverOpen(false);
                      }}
                    />
                  );
                })}
              </div>
              <div className="cft-custom-color-row">
                <input
                  type="color"
                  value={theme.accentColor}
                  onChange={(e) => setField({ accentColor: e.target.value })}
                  aria-label="Elegir color personalizado"
                />
                <span className="cft-hex-text">{theme.accentColor}</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* 5. Selector de Espaciado / Densidad */}
      <div className="cft-group cft-segmented" role="radiogroup" aria-label="Espaciado de documento">
        <button
          type="button"
          role="radio"
          aria-checked={theme.spacing === 'compact'}
          className={`cft-segment ${theme.spacing === 'compact' ? 'cft-segment--active' : ''}`}
          onClick={() => handleSelectSpacing('compact')}
          title="Espaciado compacto (máximo contenido en 1 página)"
        >
          Compacto
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={theme.spacing === 'comfortable'}
          className={`cft-segment ${theme.spacing === 'comfortable' ? 'cft-segment--active' : ''}`}
          onClick={() => handleSelectSpacing('comfortable')}
          title="Espaciado equilibrado"
        >
          Normal
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={theme.spacing === 'relaxed'}
          className={`cft-segment ${theme.spacing === 'relaxed' ? 'cft-segment--active' : ''}`}
          onClick={() => handleSelectSpacing('relaxed')}
          title="Espaciado amplio y aireado"
        >
          Amplio
        </button>
      </div>

      {/* 6. Toggle de Columnas */}
      <div className="cft-group">
        <button
          type="button"
          className={`cft-btn cft-btn--toggle ${theme.columns === 2 ? 'cft-btn--active' : ''}`}
          onClick={handleToggleColumns}
          title={theme.columns === 1 ? 'Cambiar a 2 columnas' : 'Cambiar a 1 columna'}
          aria-pressed={theme.columns === 2}
        >
          {theme.columns === 2 ? <Columns2 size={14} /> : <Rows size={14} />}
          <span className="cft-btn-text">{theme.columns === 2 ? '2 Cols' : '1 Col'}</span>
        </button>
      </div>

      <div className="cft-divider" aria-hidden="true" />

      {/* 7. Zoom Controls */}
      <div className="cft-group cft-zoom-group" role="group" aria-label="Controles de zoom">
        <button
          type="button"
          className="cft-btn-icon"
          onClick={() => handleZoomDelta(-0.1)}
          title="Alejar vista"
          aria-label="Alejar"
        >
          <ZoomOut size={13} />
        </button>
        <span className="cft-zoom-label">{Math.round(effectiveZoom * 100)}%</span>
        <button
          type="button"
          className="cft-btn-icon"
          onClick={() => handleZoomDelta(0.1)}
          title="Acercar vista"
          aria-label="Acercar"
        >
          <ZoomIn size={13} />
        </button>
        <button
          type="button"
          className="cft-btn-icon"
          onClick={handleZoomFit}
          title="Ajustar a pantalla (Fit)"
          aria-label="Ajustar a pantalla"
        >
          <Maximize2 size={13} />
        </button>
      </div>

      <div className="cft-divider" aria-hidden="true" />

      {/* 8. Acciones de Exportación & Archivo */}
      <div className="cft-group cft-actions">
        <button
          type="button"
          className="cft-btn cft-btn--export-primary"
          onClick={onExportPdf}
          disabled={exportingPdf}
          title="Exportar a PDF con formato de alta calidad"
        >
          <FileDown size={14} />
          <span>{exportingPdf ? 'Generando…' : 'Exportar PDF'}</span>
        </button>

        <button
          type="button"
          className="cft-btn cft-btn--subtle"
          onClick={onExportPdf}
          disabled={exportingPdf}
          title="Imprimir currículum (Ctrl + P)"
          aria-label="Imprimir"
        >
          <Printer size={14} />
        </button>

        <button
          type="button"
          className="cft-btn cft-btn--subtle"
          onClick={onOpenJsonModal}
          title="Exportar archivo JSON Resume"
          aria-label="Exportar JSON"
        >
          <Code size={14} />
        </button>

        <button
          type="button"
          className="cft-btn cft-btn--subtle"
          onClick={() => fileInputRef.current?.click()}
          title="Importar CV desde archivo JSON"
          aria-label="Importar archivo"
        >
          <Upload size={14} />
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImportFile(file);
            e.target.value = '';
          }}
        />
      </div>
    </nav>
  );
}
