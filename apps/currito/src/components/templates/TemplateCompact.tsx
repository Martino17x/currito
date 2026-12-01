import type { Resume, Section } from '../../types/resume';
import { DocHeader } from './shared';
import { SectionView } from './SectionView';

/**
 * Plantilla Compacta Pro: alta densidad visual para trayectorias extensas
 * que necesitan entrar en una sola hoja A4 con máxima claridad.
 */
export function TemplateCompact({ resume }: { resume: Resume }) {
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const rest = visible.filter((s) => s.type !== 'basics');

  return (
    <div className="tpl tpl-compact">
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
