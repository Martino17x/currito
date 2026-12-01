import { useRef } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import type { Resume } from '../../types/resume';
import type { CanvasShapeType, PhotoStyle, TextAlignOption } from '../../types/theme';
import { FontPicker } from '../ui/FontPicker';
import { CONTACT_BLOCK_ID, PHOTO_BLOCK_ID, type CanvasTarget } from './CanvasContext';

export function CanvasFloatingToolbar({
  resume,
  selected,
  onSelect,
  onEditSection,
  onAddText,
  onAddImage,
  onAddShape,
}: {
  resume: Resume;
  selected: CanvasTarget | null;
  onSelect: (target: CanvasTarget | null) => void;
  onEditSection?: (sectionId: string) => void;
  onAddText: () => void;
  onAddImage: () => void;
  onAddShape: () => void;
}) {
  const updateSectionStyle = useResumeStore((s) => s.updateSectionStyle);
  const resetSectionStyle = useResumeStore((s) => s.resetSectionStyle);
  const resetAllSectionStyles = useResumeStore((s) => s.resetAllSectionStyles);
  const updateTheme = useResumeStore((s) => s.updateTheme);
  const updateFreeElement = useResumeStore((s) => s.updateFreeElement);
  const removeFreeElement = useResumeStore((s) => s.removeFreeElement);
  const duplicateFreeElement = useResumeStore((s) => s.duplicateFreeElement);
  const changeLayer = useResumeStore((s) => s.changeLayer);
  const replaceImgRef = useRef<HTMLInputElement>(null);
  const basicsSection = resume.sections.find((s) => s.type === 'basics');

  const hasAnySectionOverrides = Boolean(
    resume.sectionStyles && Object.keys(resume.sectionStyles).length > 0,
  );

  // Sin selección: mostrar barra rápida para agregar elementos o pista de uso.
  if (!selected) {
    return (
      <div className="canvas-toolbar">
        <span className="canvas-toolbar__hint">
          Clic en cualquier sección o bloque del CV para moverlo, rotarlo, cambiar fuente/tamaño o superponer capas. Doble clic edita contenido.
        </span>
        <div className="canvas-toolbar__group">
          <button type="button" className="canvas-tb-btn canvas-tb-btn--accent" onClick={onAddText}>
            + Texto
          </button>
          <button type="button" className="canvas-tb-btn" onClick={onAddImage}>
            + Imagen
          </button>
          <button type="button" className="canvas-tb-btn" onClick={onAddShape}>
            + Forma
          </button>
          {hasAnySectionOverrides && (
            <button
              type="button"
              className="canvas-tb-btn canvas-tb-btn--ghost"
              onClick={() => resetAllSectionStyles(resume.id)}
              title="Restablecer todas las posiciones y estilos personalizados"
            >
              Restablecer todo
            </button>
          )}
        </div>
      </div>
    );
  }

  // ===== SECCIÓN O BLOQUE DEL CV SELECCIONADO (incluida foto y contacto) =====
  if (selected.kind === 'section') {
    const isPhoto = selected.id === PHOTO_BLOCK_ID;
    const isContact = selected.id === CONTACT_BLOCK_ID;
    const section = resume.sections.find((s) => s.id === selected.id);
    const editTargetId = isPhoto || isContact ? basicsSection?.id : selected.id;
    const st = resume.sectionStyles?.[selected.id] ?? {};
    const rotate = st.rotate ?? 0;
    const zIndex = st.zIndex ?? 5;
    const delta = st.fontSizeDelta ?? 0;
    const scale = st.scale ?? 1;

    if (isPhoto) {
      return (
        <div className="canvas-toolbar canvas-toolbar--active">
          <span className="canvas-toolbar__badge">Foto de perfil</span>

          {onEditSection && editTargetId && (
            <button
              type="button"
              className="canvas-tb-btn canvas-tb-btn--accent"
              onClick={() => onEditSection(editTargetId)}
              title="Cambiar o quitar la foto de perfil"
            >
              Cambiar foto
            </button>
          )}

          <div className="canvas-toolbar__group" title="Achicar o agrandar la foto">
            <button
              type="button"
              className="canvas-tb-btn"
              onClick={() =>
                updateSectionStyle(resume.id, selected.id, {
                  scale: Math.max(0.4, Math.round((scale - 0.1) * 10) / 10),
                })
              }
            >
              −
            </button>
            <span className="canvas-tb-val">{Math.round(scale * 100)}%</span>
            <button
              type="button"
              className="canvas-tb-btn"
              onClick={() =>
                updateSectionStyle(resume.id, selected.id, {
                  scale: Math.min(2.2, Math.round((scale + 0.1) * 10) / 10),
                })
              }
            >
              +
            </button>
          </div>

          <div className="canvas-toolbar__group" title="Marco de la foto">
            {(['rect', 'squircle', 'circle', 'offset-frame'] as PhotoStyle[]).map((ps) => (
              <button
                key={ps}
                type="button"
                className={`canvas-tb-btn ${(resume.theme.photoStyle ?? 'circle') === ps ? 'canvas-tb-btn--on' : ''}`}
                onClick={() => updateTheme(resume.id, (th) => ({ ...th, photoStyle: ps }))}
              >
                {ps === 'rect'
                  ? 'Rect.'
                  : ps === 'squircle'
                    ? 'Redond.'
                    : ps === 'circle'
                      ? 'Círculo'
                      : 'Marco'}
              </button>
            ))}
          </div>

          <div className="canvas-toolbar__group" title="Rotación">
            <button
              type="button"
              className="canvas-tb-btn"
              onClick={() => updateSectionStyle(resume.id, selected.id, { rotate: rotate - 15 })}
            >
              ↺
            </button>
            <button
              type="button"
              className="canvas-tb-btn canvas-tb-val-btn"
              onClick={() => updateSectionStyle(resume.id, selected.id, { rotate: 0 })}
            >
              {rotate}°
            </button>
            <button
              type="button"
              className="canvas-tb-btn"
              onClick={() => updateSectionStyle(resume.id, selected.id, { rotate: rotate + 15 })}
            >
              ↻
            </button>
          </div>

          <div className="canvas-toolbar__group" title="Capas (superponer o interponer con texto)">
            <button
              type="button"
              className="canvas-tb-btn"
              onClick={() => changeLayer(resume.id, selected, -2)}
            >
              ↓ Atrás
            </button>
            <span className="canvas-tb-val">z{zIndex}</span>
            <button
              type="button"
              className="canvas-tb-btn"
              onClick={() => changeLayer(resume.id, selected, 2)}
            >
              ↑ Adelante
            </button>
          </div>

          <button
            type="button"
            className="canvas-tb-btn canvas-tb-btn--ghost"
            onClick={() => resetSectionStyle(resume.id, selected.id)}
          >
            Restablecer
          </button>
        </div>
      );
    }

    return (
      <div className="canvas-toolbar canvas-toolbar--active">
        <span className="canvas-toolbar__badge">
          {isContact ? 'Contacto' : section?.title || 'Sección'}
        </span>

        {onEditSection && editTargetId && (
          <button
            type="button"
            className="canvas-tb-btn canvas-tb-btn--accent"
            onClick={() => onEditSection(editTargetId)}
            title="Abrir el editor de contenido de esta sección"
          >
            {isContact ? 'Editar contacto' : 'Editar texto'}
          </button>
        )}

        <div className="canvas-toolbar__sep" />

        <FontPicker
          compact
          allowInherit
          inheritLabel="Fuente del CV"
          value={st.fontFamily ?? ''}
          onChange={(fontFamily) =>
            updateSectionStyle(resume.id, selected.id, {
              fontFamily: fontFamily || undefined,
            })
          }
        />

        <div className="canvas-toolbar__group" title="Achicar o agrandar texto de esta sección">
          <button
            type="button"
            className="canvas-tb-btn"
            onClick={() =>
              updateSectionStyle(resume.id, selected.id, {
                fontSizeDelta: Math.max(-5, delta - 1),
              })
            }
          >
            A−
          </button>
          <span className="canvas-tb-val">
            {Math.round((resume.theme.baseFontSize + delta) * 10) / 10}pt
          </span>
          <button
            type="button"
            className="canvas-tb-btn"
            onClick={() =>
              updateSectionStyle(resume.id, selected.id, {
                fontSizeDelta: Math.min(14, delta + 1),
              })
            }
          >
            A+
          </button>
        </div>

        <div className="canvas-toolbar__group" title="Alineación del texto">
          {(['left', 'center', 'right'] as TextAlignOption[]).map((al) => (
            <button
              key={al}
              type="button"
              className={`canvas-tb-btn ${st.textAlign === al ? 'canvas-tb-btn--on' : ''}`}
              onClick={() => updateSectionStyle(resume.id, selected.id, { textAlign: al })}
            >
              {al === 'left' ? 'Izq' : al === 'center' ? 'Cen' : 'Der'}
            </button>
          ))}
        </div>

        <div className="canvas-toolbar__group" title="Orientación / rotación">
          <button
            type="button"
            className="canvas-tb-btn"
            onClick={() => updateSectionStyle(resume.id, selected.id, { rotate: rotate - 15 })}
          >
            ↺
          </button>
          <button
            type="button"
            className="canvas-tb-btn canvas-tb-val-btn"
            onClick={() => updateSectionStyle(resume.id, selected.id, { rotate: 0 })}
            title="Clic para volver a 0°"
          >
            {rotate}°
          </button>
          <button
            type="button"
            className="canvas-tb-btn"
            onClick={() => updateSectionStyle(resume.id, selected.id, { rotate: rotate + 15 })}
          >
            ↻
          </button>
        </div>

        <div className="canvas-toolbar__group" title="Orden de capas para superponer texto e imágenes">
          <button
            type="button"
            className="canvas-tb-btn"
            onClick={() => changeLayer(resume.id, selected, -2)}
            title="Enviar atrás (debajo de imágenes o formas)"
          >
            ↓ Atrás
          </button>
          <span className="canvas-tb-val">z{zIndex}</span>
          <button
            type="button"
            className="canvas-tb-btn"
            onClick={() => changeLayer(resume.id, selected, 2)}
            title="Traer adelante (por encima de imágenes o formas)"
          >
            ↑ Adelante
          </button>
        </div>

        <label className="canvas-tb-color" title="Color de texto de esta sección">
          <span>A</span>
          <input
            type="color"
            value={st.textColor || resume.theme.mainText || '#1f2430'}
            onChange={(e) =>
              updateSectionStyle(resume.id, selected.id, { textColor: e.target.value })
            }
          />
        </label>

        <label className="canvas-tb-color" title="Color de fondo de esta sección">
          <span>Fondo</span>
          <input
            type="color"
            value={st.bgColor || '#f1f5f9'}
            onChange={(e) =>
              updateSectionStyle(resume.id, selected.id, { bgColor: e.target.value })
            }
          />
        </label>

        {st.bgColor && (
          <button
            type="button"
            className="canvas-tb-btn"
            onClick={() => updateSectionStyle(resume.id, selected.id, { bgColor: undefined })}
            title="Quitar color de fondo"
          >
            Sin fondo
          </button>
        )}

        <button
          type="button"
          className="canvas-tb-btn canvas-tb-btn--ghost"
          onClick={() => resetSectionStyle(resume.id, selected.id)}
          title="Volver a la posición y estilo original de esta sección"
        >
          Restablecer
        </button>
      </div>
    );
  }

  // ===== ELEMENTO LIBRE (TEXTO / IMAGEN / FORMA) SELECCIONADO =====
  const el = resume.freeElements?.find((item) => item.id === selected.id);
  if (!el) return null;

  const rotate = el.rotate ?? 0;
  const opacityPct = Math.round((el.opacity ?? 1) * 100);

  return (
    <div className="canvas-toolbar canvas-toolbar--active">
      <span className="canvas-toolbar__badge">
        {el.kind === 'text' ? 'Texto libre' : el.kind === 'image' ? 'Imagen' : 'Forma'}
      </span>

      {el.kind === 'text' && (
        <>
          <FontPicker
            compact
            value={el.fontFamily ?? resume.theme.fontFamily}
            onChange={(fontFamily) => updateFreeElement(resume.id, el.id, { fontFamily })}
          />
          <div className="canvas-toolbar__group" title="Tamaño de texto libre">
            <button
              type="button"
              className="canvas-tb-btn"
              onClick={() =>
                updateFreeElement(resume.id, el.id, {
                  fontSize: Math.max(7, (el.fontSize ?? 14) - 2),
                })
              }
            >
              A−
            </button>
            <span className="canvas-tb-val">{el.fontSize ?? 14}pt</span>
            <button
              type="button"
              className="canvas-tb-btn"
              onClick={() =>
                updateFreeElement(resume.id, el.id, {
                  fontSize: Math.min(96, (el.fontSize ?? 14) + 2),
                })
              }
            >
              A+
            </button>
          </div>

          <button
            type="button"
            className={`canvas-tb-btn ${el.fontWeight === 700 ? 'canvas-tb-btn--on' : ''}`}
            onClick={() =>
              updateFreeElement(resume.id, el.id, {
                fontWeight: el.fontWeight === 700 ? 400 : 700,
              })
            }
            title="Negrita"
          >
            <strong>B</strong>
          </button>
          <button
            type="button"
            className={`canvas-tb-btn ${el.fontStyle === 'italic' ? 'canvas-tb-btn--on' : ''}`}
            onClick={() =>
              updateFreeElement(resume.id, el.id, {
                fontStyle: el.fontStyle === 'italic' ? 'normal' : 'italic',
              })
            }
            title="Cursiva"
          >
            <em>I</em>
          </button>

          <div className="canvas-toolbar__group">
            {(['left', 'center', 'right'] as TextAlignOption[]).map((al) => (
              <button
                key={al}
                type="button"
                className={`canvas-tb-btn ${(el.textAlign ?? 'left') === al ? 'canvas-tb-btn--on' : ''}`}
                onClick={() => updateFreeElement(resume.id, el.id, { textAlign: al })}
              >
                {al === 'left' ? 'Izq' : al === 'center' ? 'Cen' : 'Der'}
              </button>
            ))}
          </div>

          <label className="canvas-tb-color" title="Color de texto">
            <span>A</span>
            <input
              type="color"
              value={el.color ?? '#1e293b'}
              onChange={(e) => updateFreeElement(resume.id, el.id, { color: e.target.value })}
            />
          </label>
          <label className="canvas-tb-color" title="Fondo del cuadro de texto">
            <span>Fondo</span>
            <input
              type="color"
              value={el.bgColor && el.bgColor !== 'transparent' ? el.bgColor : '#ffffff'}
              onChange={(e) => updateFreeElement(resume.id, el.id, { bgColor: e.target.value })}
            />
          </label>
          {el.bgColor && el.bgColor !== 'transparent' && (
            <button
              type="button"
              className="canvas-tb-btn"
              onClick={() => updateFreeElement(resume.id, el.id, { bgColor: 'transparent' })}
            >
              Transp.
            </button>
          )}
        </>
      )}

      {el.kind === 'image' && (
        <>
          <button
            type="button"
            className="canvas-tb-btn"
            onClick={() => replaceImgRef.current?.click()}
          >
            Cambiar foto
          </button>
          <input
            ref={replaceImgRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const reader = new FileReader();
              reader.onload = () => {
                if (typeof reader.result === 'string') {
                  updateFreeElement(resume.id, el.id, { src: reader.result });
                }
              };
              reader.readAsDataURL(f);
              e.target.value = '';
            }}
          />
          <div className="canvas-toolbar__group" title="Forma de recorte">
            {(['rect', 'rounded', 'circle'] as CanvasShapeType[]).map((sh) => (
              <button
                key={sh}
                type="button"
                className={`canvas-tb-btn ${(el.shapeType ?? 'rounded') === sh ? 'canvas-tb-btn--on' : ''}`}
                onClick={() => updateFreeElement(resume.id, el.id, { shapeType: sh })}
              >
                {sh === 'rect' ? 'Cuadr.' : sh === 'rounded' ? 'Redond.' : 'Círculo'}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="canvas-tb-btn"
            onClick={() =>
              updateFreeElement(resume.id, el.id, {
                objectFit: el.objectFit === 'contain' ? 'cover' : 'contain',
              })
            }
          >
            {el.objectFit === 'contain' ? 'Completo' : 'Recortar'}
          </button>
        </>
      )}

      {el.kind === 'shape' && (
        <>
          <div className="canvas-toolbar__group">
            {(['rect', 'rounded', 'circle', 'pill'] as CanvasShapeType[]).map((sh) => (
              <button
                key={sh}
                type="button"
                className={`canvas-tb-btn ${(el.shapeType ?? 'rounded') === sh ? 'canvas-tb-btn--on' : ''}`}
                onClick={() => updateFreeElement(resume.id, el.id, { shapeType: sh })}
              >
                {sh === 'rect'
                  ? 'Rect.'
                  : sh === 'rounded'
                    ? 'Redond.'
                    : sh === 'circle'
                      ? 'Círculo'
                      : 'Píldora'}
              </button>
            ))}
          </div>
          <label className="canvas-tb-color" title="Color de relleno">
            <span>Color</span>
            <input
              type="color"
              value={el.bgColor ?? resume.theme.accentColor}
              onChange={(e) => updateFreeElement(resume.id, el.id, { bgColor: e.target.value })}
            />
          </label>
        </>
      )}

      <div className="canvas-toolbar__group" title="Opacidad">
        <span className="canvas-tb-val">{opacityPct}%</span>
        <input
          type="range"
          min={15}
          max={100}
          step={5}
          value={opacityPct}
          className="canvas-tb-range"
          onChange={(e) =>
            updateFreeElement(resume.id, el.id, { opacity: Number(e.target.value) / 100 })
          }
        />
      </div>

      <div className="canvas-toolbar__group" title="Rotación">
        <button
          type="button"
          className="canvas-tb-btn"
          onClick={() => updateFreeElement(resume.id, el.id, { rotate: rotate - 15 })}
        >
          ↺
        </button>
        <button
          type="button"
          className="canvas-tb-btn canvas-tb-val-btn"
          onClick={() => updateFreeElement(resume.id, el.id, { rotate: 0 })}
          title="Clic para volver a 0°"
        >
          {rotate}°
        </button>
        <button
          type="button"
          className="canvas-tb-btn"
          onClick={() => updateFreeElement(resume.id, el.id, { rotate: rotate + 15 })}
        >
          ↻
        </button>
      </div>

      <div className="canvas-toolbar__group" title="Superponer o interponer capas">
        <button
          type="button"
          className="canvas-tb-btn"
          onClick={() => changeLayer(resume.id, selected, -2)}
          title="Enviar detrás del texto / secciones"
        >
          ↓ Atrás
        </button>
        <span className="canvas-tb-val">z{el.zIndex ?? 10}</span>
        <button
          type="button"
          className="canvas-tb-btn"
          onClick={() => changeLayer(resume.id, selected, 2)}
          title="Traer por delante del texto / imágenes"
        >
          ↑ Adelante
        </button>
      </div>

      <button
        type="button"
        className="canvas-tb-btn"
        onClick={() => {
          const copyId = duplicateFreeElement(resume.id, el.id);
          if (copyId) onSelect({ kind: 'element', id: copyId });
        }}
        title="Duplicar elemento"
      >
        Duplicar
      </button>

      <button
        type="button"
        className="canvas-tb-btn canvas-tb-btn--danger"
        onClick={() => {
          removeFreeElement(resume.id, el.id);
          onSelect(null);
        }}
        title="Eliminar elemento"
      >
        Eliminar
      </button>
    </div>
  );
}
