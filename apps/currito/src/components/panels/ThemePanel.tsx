import { COLOR_PALETTES } from '../../data/colorPalettes';
import { FONT_LIST, ensureFontLoaded, getFontCss } from '../../lib/fonts';
import { useResumeStore } from '../../store/resumeStore';
import { useUiStore } from '../../store/uiStore';
import type { Resume } from '../../types/resume';
import type { DynamicLayoutClass, HeaderStyle, HeaderVariant, PhotoStyle } from '../../types/theme';
import { ToggleField } from '../editor/fields';
import { FontPicker } from '../ui/FontPicker';
import { Select } from '../ui/Select';
import { XIcon } from '../ui/icons';

export function ThemePanel({ resume }: { resume: Resume }) {
  const updateTheme = useResumeStore((s) => s.updateTheme);
  const setTemplate = useResumeStore((s) => s.setTemplate);
  const setShowThemePanel = useUiStore((s) => s.setShowThemePanel);
  const t = resume.theme;
  const set = (patch: Partial<typeof t>) => updateTheme(resume.id, (th) => ({ ...th, ...patch }));

  const applyPalette = (paletteId: string) => {
    const preset = COLOR_PALETTES.find((p) => p.id === paletteId);
    if (!preset) return;
    // Si el usuario elige una organización editorial con barra/arco/banda, usamos el motor catalog
    // que renderiza fielmente las 5 zonas de color y la estructura elegida sin perder ningún dato del CV.
    if (resume.templateId !== 'catalog') {
      setTemplate(resume.id, 'catalog');
    }
    set({
      ...preset.theme,
    });
  };

  const adjustBaseSize = (delta: number) => {
    const next = Math.max(7.5, Math.min(20, Math.round((t.baseFontSize + delta) * 2) / 2));
    set({ baseFontSize: next });
  };

  return (
    <aside className="drawer drawer--wide">
      <div className="drawer-head">
        <h2>Tema y Diseño</h2>
        <button type="button" className="btn-icon" onClick={() => setShowThemePanel(false)}>
          <XIcon />
        </button>
      </div>
      <div className="form">
        {/* ===== 1. Paletas de organización de colores (1 clic) ===== */}
        <div className="field">
          <span className="field-label">Organización de colores (1 clic)</span>
          <div className="palette-grid">
            {COLOR_PALETTES.map((p) => {
              const active =
                t.headerVariant === p.theme.headerVariant &&
                t.accentColor.toLowerCase() === p.theme.accentColor.toLowerCase() &&
                (t.bgSidebar ?? '').toLowerCase() === p.theme.bgSidebar.toLowerCase();
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`palette-card ${active ? 'palette-card--active' : ''}`}
                  onClick={() => applyPalette(p.id)}
                  title={p.subtitle}
                >
                  <span className="palette-swatches">
                    {p.swatches.map((hex, idx) => (
                      <span
                        key={idx}
                        className="palette-swatch"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                  <span className="palette-card__name">{p.name}</span>
                  <span className="palette-card__sub">{p.subtitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ===== 2. Organizador manual de colores ===== */}
        <div className="field">
          <span className="field-label">Colores personalizados</span>
          <div className="color-organizer-grid">
            <label className="color-chip">
              <input
                type="color"
                value={t.primaryColor || t.accentColor}
                onChange={(e) => set({ primaryColor: e.target.value })}
              />
              <span>Primario</span>
            </label>
            <label className="color-chip">
              <input
                type="color"
                value={t.accentColor}
                onChange={(e) => set({ accentColor: e.target.value })}
              />
              <span>Acento</span>
            </label>
            <label className="color-chip">
              <input
                type="color"
                value={t.bgSidebar || '#f1f5f9'}
                onChange={(e) => set({ bgSidebar: e.target.value })}
              />
              <span>Barra / Banda</span>
            </label>
            <label className="color-chip">
              <input
                type="color"
                value={t.mainBg || '#ffffff'}
                onChange={(e) => set({ mainBg: e.target.value })}
              />
              <span>Hoja</span>
            </label>
            <label className="color-chip">
              <input
                type="color"
                value={t.mainText || '#1f2430'}
                onChange={(e) => set({ mainText: e.target.value })}
              />
              <span>Texto</span>
            </label>
            <label className="color-chip">
              <input
                type="color"
                value={t.badgeBg || '#e2e8f0'}
                onChange={(e) => set({ badgeBg: e.target.value })}
              />
              <span>Etiquetas</span>
            </label>
          </div>
        </div>

        {/* ===== 3. Estructura visual & Estilo de títulos ===== */}
        <div className="field-row-2">
          <label className="field">
            <span className="field-label">Organización visual</span>
            <Select
              options={[
                { value: 'default', label: 'Estándar' },
                { value: 'split-strip', label: 'Franja salvia + Hero' },
                { value: 'arch-right', label: 'Arco lateral derecho' },
                { value: 'top-band', label: 'Banda superior' },
                { value: 'pill-sidebar', label: 'Barra con cápsulas' },
                { value: 'split-warm', label: 'División cálida' },
                { value: 'organic-oval', label: 'Óvalo orgánico' },
              ]}
              value={t.headerVariant ?? 'default'}
              onChange={(v) => set({ headerVariant: v as HeaderVariant })}
              ariaLabel="Organización visual"
            />
          </label>

          <label className="field">
            <span className="field-label">Estilo de títulos</span>
            <Select
              options={[
                { value: 'pill', label: 'Píldora a color' },
                { value: 'pill-white', label: 'Píldora blanca' },
                { value: 'accent-bar', label: 'Barra de acento' },
                { value: 'underline', label: 'Subrayado' },
                { value: 'simple', label: 'Simple' },
              ]}
              value={t.headerStyle}
              onChange={(v) => set({ headerStyle: v as HeaderStyle })}
              ariaLabel="Estilo de títulos"
            />
          </label>
        </div>

        {resume.templateId === 'catalog' && (
          <div className="field-row-2">
            <label className="field">
              <span className="field-label">Posición de barra</span>
              <Select
                options={[
                  { value: 'layout-sidebar-left', label: 'Barra izquierda' },
                  { value: 'layout-sidebar-right', label: 'Barra derecha' },
                  { value: 'layout-single-column', label: 'Encabezado arriba' },
                ]}
                value={
                  t.layoutClass === 'layout-sidebar-right' || t.layoutClass === 'sidebar-right'
                    ? 'layout-sidebar-right'
                    : t.layoutClass === 'layout-single-column' ||
                        t.layoutClass === 'header-banner' ||
                        t.layoutClass === 'minimal-ats'
                      ? 'layout-single-column'
                      : 'layout-sidebar-left'
                }
                onChange={(v) => set({ layoutClass: v as DynamicLayoutClass })}
                ariaLabel="Posición de barra"
              />
            </label>

            <label className="field">
              <span className="field-label">Marco de foto</span>
              <Select
                options={[
                  { value: 'rect', label: 'Rectangular' },
                  { value: 'circle', label: 'Circular' },
                  { value: 'squircle', label: 'Redondeado' },
                  { value: 'offset-frame', label: 'Marco con sombra' },
                ]}
                value={t.photoStyle ?? 'circle'}
                onChange={(v) => set({ photoStyle: v as PhotoStyle })}
                ariaLabel="Marco de foto"
              />
            </label>
          </div>
        )}

        {/* ===== 4. 100+ Tipografías con buscador ===== */}
        <div className="field">
          <span className="field-label">
            Tipografía de texto ({FONT_LIST.length} disponibles)
          </span>
          <FontPicker
            value={t.fontFamily}
            onChange={(fontFamily) => {
              ensureFontLoaded(fontFamily);
              set({ fontFamily, fontBodyCss: getFontCss(fontFamily) });
            }}
          />
        </div>

        <div className="field">
          <span className="field-label">Tipografía de títulos y nombre</span>
          <FontPicker
            allowInherit
            inheritLabel="Usar misma fuente del texto"
            value={t.headingFontFamily ?? ''}
            onChange={(headingFontFamily) => {
              if (headingFontFamily) {
                ensureFontLoaded(headingFontFamily);
                set({
                  headingFontFamily,
                  fontHeadingCss: getFontCss(headingFontFamily),
                });
              } else {
                set({
                  headingFontFamily: undefined,
                  fontHeadingCss: getFontCss(t.fontFamily),
                });
              }
            }}
          />
        </div>

        {/* ===== 5. Tamaño de letra amplio + botones A- / A+ ===== */}
        <div className="field">
          <div className="field-label-row">
            <span className="field-label">Tamaño de letra: {t.baseFontSize}pt</span>
            <div className="stepper-group">
              <button
                type="button"
                className="stepper-btn"
                onClick={() => adjustBaseSize(-0.5)}
                title="Achicar texto"
              >
                A−
              </button>
              <button
                type="button"
                className="stepper-btn"
                onClick={() => set({ baseFontSize: 10.5 })}
                title="Restablecer a 10.5pt"
              >
                Reset
              </button>
              <button
                type="button"
                className="stepper-btn"
                onClick={() => adjustBaseSize(0.5)}
                title="Agrandar texto"
              >
                A+
              </button>
            </div>
          </div>
          <input
            type="range"
            min={7.5}
            max={20}
            step={0.5}
            value={t.baseFontSize}
            onChange={(e) => set({ baseFontSize: Number(e.target.value) })}
          />
        </div>

        <label className="field">
          <span className="field-label">Escala de títulos: ×{t.headingScale.toFixed(2)}</span>
          <input
            type="range"
            min={1.0}
            max={2.2}
            step={0.05}
            value={t.headingScale}
            onChange={(e) => set({ headingScale: Number(e.target.value) })}
          />
        </label>

        <div className="field-row-2">
          <label className="field">
            <span className="field-label">Espaciado</span>
            <Select
              options={[
                { value: 'compact', label: 'Compacto' },
                { value: 'comfortable', label: 'Cómodo' },
                { value: 'relaxed', label: 'Espaciado' },
              ]}
              value={t.spacing}
              onChange={(spacing) => set({ spacing })}
              ariaLabel="Espaciado"
            />
          </label>

          <label className="field">
            <span className="field-label">Columnas cuerpo</span>
            <Select
              options={[
                { value: '1', label: '1 columna' },
                { value: '2', label: '2 columnas' },
              ]}
              value={String(t.columns)}
              onChange={(v) => set({ columns: v === '2' ? 2 : 1 })}
              ariaLabel="Columnas"
            />
          </label>
        </div>

        <ToggleField
          label="Nombre en mayúsculas"
          checked={t.nameUppercase}
          onChange={(nameUppercase) => set({ nameUppercase })}
        />
        <ToggleField
          label="Etiquetas de contacto (Email:, Tel:)"
          checked={t.contactLabels}
          onChange={(contactLabels) => set({ contactLabels })}
        />
        <p className="field-help">Etiquetas de texto: compatibles con el ATS (los iconos gráficos no lo son).</p>
      </div>
    </aside>
  );
}
