import { useEffect, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import { ensureFontLoaded, getFontCss } from '../../lib/fonts';
import type { Resume } from '../../types/resume';
import type { CanvasElement } from '../../types/theme';
import { useCanvasContext } from './CanvasContext';

function elementRadius(el: CanvasElement): string {
  if (el.shapeType === 'circle') return '50%';
  if (el.shapeType === 'pill') return '999px';
  if (el.shapeType === 'rounded') return `${el.borderRadius ?? 14}px`;
  return `${el.borderRadius ?? 0}px`;
}

function FreeElementItem({ el }: { el: CanvasElement }) {
  const ctx = useCanvasContext();
  const [editingText, setEditingText] = useState(false);
  const interactive = Boolean(ctx?.interactive);
  const selected = interactive && ctx?.selected?.kind === 'element' && ctx.selected.id === el.id;

  useEffect(() => {
    if (el.fontFamily) ensureFontLoaded(el.fontFamily);
  }, [el.fontFamily]);

  useEffect(() => {
    if (!selected) setEditingText(false);
  }, [selected]);

  const startDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!interactive || !ctx || editingText || e.button !== 0) return;
    if ((e.target as HTMLElement).closest('.canvas-el-handle')) return;
    e.stopPropagation();
    ctx.onSelect({ kind: 'element', id: el.id });

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = el.x;
    const origY = el.y;
    const zoom = ctx.zoom || 1;

    const onMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - startX) / zoom;
      const dy = (ev.clientY - startY) / zoom;
      ctx.onUpdateElement?.(el.id, {
        x: Math.round(origX + dx),
        y: Math.round(origY + dy),
      });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const startResize = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!interactive || !ctx || e.button !== 0) return;
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const origW = el.width;
    const origH = el.height;
    const zoom = ctx.zoom || 1;

    const onMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - startX) / zoom;
      const dy = (ev.clientY - startY) / zoom;
      ctx.onUpdateElement?.(el.id, {
        width: Math.max(36, Math.round(origW + dx)),
        height: Math.max(24, Math.round(origH + dy)),
      });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const startRotate = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!interactive || !ctx || e.button !== 0) return;
    e.stopPropagation();
    const parent = (e.currentTarget.parentElement as HTMLElement | null)?.getBoundingClientRect();
    if (!parent) return;
    const cx = parent.left + parent.width / 2;
    const cy = parent.top + parent.height / 2;

    const onMove = (ev: PointerEvent) => {
      const rad = Math.atan2(ev.clientY - cy, ev.clientX - cx);
      let deg = Math.round((rad * 180) / Math.PI + 90);
      if (ev.shiftKey) deg = Math.round(deg / 15) * 15;
      while (deg > 180) deg -= 360;
      while (deg < -180) deg += 360;
      ctx.onUpdateElement?.(el.id, { rotate: deg });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const boxStyle: CSSProperties = {
    position: 'absolute',
    left: `${el.x}px`,
    top: `${el.y}px`,
    width: `${el.width}px`,
    height: `${el.height}px`,
    zIndex: el.zIndex ?? 10,
    opacity: el.opacity ?? 1,
    transform: el.rotate ? `rotate(${el.rotate}deg)` : undefined,
    transformOrigin: 'center center',
    boxSizing: 'border-box',
  };

  const radius = elementRadius(el);

  return (
    <div
      className={`canvas-free-el canvas-free-el--${el.kind} ${interactive ? 'canvas-free-el--interactive' : ''} ${selected ? 'canvas-free-el--selected' : ''}`}
      style={boxStyle}
      onPointerDown={startDrag}
      onDoubleClick={(e) => {
        if (!interactive || el.kind !== 'text') return;
        e.stopPropagation();
        setEditingText(true);
      }}
    >
      {el.kind === 'text' && (
        editingText ? (
          <textarea
            className="canvas-free-textarea"
            value={el.text ?? ''}
            autoFocus
            onChange={(e) => ctx?.onUpdateElement?.(el.id, { text: e.target.value })}
            onBlur={() => setEditingText(false)}
            style={{
              fontFamily: getFontCss(el.fontFamily),
              fontSize: `${el.fontSize ?? 14}pt`,
              fontWeight: el.fontWeight ?? 600,
              fontStyle: el.fontStyle ?? 'normal',
              textAlign: el.textAlign ?? 'left',
              color: el.color ?? '#1e293b',
              background: el.bgColor && el.bgColor !== 'transparent' ? el.bgColor : 'rgba(255,255,255,0.85)',
              borderRadius: radius,
            }}
          />
        ) : (
          <div
            className="canvas-free-text"
            style={{
              fontFamily: getFontCss(el.fontFamily),
              fontSize: `${el.fontSize ?? 14}pt`,
              fontWeight: el.fontWeight ?? 600,
              fontStyle: el.fontStyle ?? 'normal',
              textAlign: el.textAlign ?? 'left',
              color: el.color ?? '#1e293b',
              background: el.bgColor ?? 'transparent',
              borderRadius: radius,
            }}
          >
            {el.text || 'Doble clic para escribir…'}
          </div>
        )
      )}

      {el.kind === 'image' && el.src && (
        <img
          src={el.src}
          alt=""
          draggable={false}
          className="canvas-free-img"
          style={{
            objectFit: el.objectFit ?? 'cover',
            borderRadius: radius,
            border: el.borderWidth ? `${el.borderWidth}px solid ${el.borderColor ?? '#ffffff'}` : undefined,
          }}
        />
      )}

      {el.kind === 'shape' && (
        <div
          className="canvas-free-shape"
          style={{
            background: el.bgColor ?? '#3b82f6',
            borderRadius: radius,
            border: el.borderWidth ? `${el.borderWidth}px solid ${el.borderColor ?? '#1e293b'}` : undefined,
          }}
        />
      )}

      {selected && (
        <>
          <button
            type="button"
            className="canvas-el-handle canvas-el-rotate"
            onPointerDown={startRotate}
            title="Arrastrá para rotar (Shift = pasos de 15°)"
            aria-label="Rotar elemento"
          >
            ↻
          </button>
          <button
            type="button"
            className="canvas-el-handle canvas-el-resize"
            onPointerDown={startResize}
            title="Arrastrá para cambiar tamaño"
            aria-label="Redimensionar elemento"
          />
        </>
      )}
    </div>
  );
}

/** Capa absoluta de elementos libres (textos, imágenes y formas) — visible en preview y en PDF. */
export function FreeElementsLayer({ resume }: { resume: Resume }) {
  const elements = resume.freeElements;
  if (!elements?.length) return null;
  return (
    <>
      {elements.map((el) => (
        <FreeElementItem key={el.id} el={el} />
      ))}
    </>
  );
}
