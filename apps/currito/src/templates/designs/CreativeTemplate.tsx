import type { Resume, Section } from '../../types/resume';
import { DocHeader } from '../components/DocHeader';
import { SectionDispatcher } from '../components/SectionDispatcher';

export function CreativeTemplate({ resume }: { resume: Resume }) {
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const rest = visible.filter((s) => s.type !== 'basics');

  return (
    <div className="tpl tpl-creative">
      <DocHeader basics={basics} theme={theme} variant="default" />
      <div className="tpl-body" data-cols={theme.columns}>
        {rest.map((s) => (
          <SectionDispatcher
            key={s.id}
            section={s}
            headerStyle={theme.headerStyle}
            skillsVariant="pills"
          />
        ))}
      </div>
    </div>
  );
}
