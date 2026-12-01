import type { Resume, Section } from '../../types/resume';
import { DocHeader } from './shared';
import { SectionView } from './SectionView';

/**
 * Plantilla Cronológica (Timeline): conectores verticales e indicadores
 * circulares en cada entrada de experiencia, formación y proyectos.
 */
export function TemplateTimeline({ resume }: { resume: Resume }) {
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const rest = visible.filter((s) => s.type !== 'basics');

  return (
    <div className="tpl tpl-timeline">
      <header className="doc-header">
        <DocHeader basics={basics} theme={theme} />
      </header>
      <div className="tpl-body" data-cols={theme.columns}>
        {rest.map((s) => (
          <SectionView key={s.id} section={s} headerStyle={theme.headerStyle} />
        ))}
      </div>
    </div>
  );
}
