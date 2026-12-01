import { memo, useEffect, useRef, useState } from 'react';
import type { Resume } from '../../types/resume';
import { docVars } from '../templates/shared';
import { TemplateRenderer } from './TemplateRenderer';

const A4_WIDTH_PX = 794; // 210mm @ 96DPI
const A4_HEIGHT_PX = 1123; // 297mm @ 96DPI

export interface RealResumeThumbnailProps {
  resume: Resume;
  className?: string;
  fixedScale?: number;
}

/**
 * Motor de Renderizado Real de Currito (Micro-renderer A4)
 * Renderiza el documento real a micro-escala mediante GPU-accelerated transform: scale(),
 * garantizando cero duplicación, nitidez tipográfica y fidelidad idéntica al PDF final.
 */
export const RealResumeThumbnail = memo(function RealResumeThumbnail({
  resume,
  className = '',
  fixedScale,
}: RealResumeThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(fixedScale ?? 0.25);

  useEffect(() => {
    if (fixedScale !== undefined) {
      setScale(fixedScale);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const computeScale = () => {
      const containerW = el.clientWidth;
      if (containerW > 0) {
        setScale(containerW / A4_WIDTH_PX);
      }
    };

    computeScale();
    const ro = new ResizeObserver(computeScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fixedScale]);

  return (
    <div
      ref={containerRef}
      className={`real-thumb-container ${className}`}
      aria-hidden="true"
      style={{
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      <div
        className="real-thumb-scaler"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          width: `${A4_WIDTH_PX}px`,
          minHeight: `${A4_HEIGHT_PX}px`,
          pointerEvents: 'none',
          userSelect: 'none',
          contain: 'layout style paint',
        }}
      >
        <div
          className="doc-page real-thumb-doc"
          style={docVars(resume.theme)}
        >
          <TemplateRenderer resume={resume} />
        </div>
      </div>
    </div>
  );
});
