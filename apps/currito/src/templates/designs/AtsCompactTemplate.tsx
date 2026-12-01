import type { Resume, Section } from '../../types/resume';
import { DocHeader } from '../components/DocHeader';
import { SectionDispatcher } from '../components/SectionDispatcher';

export function AtsCompactTemplate({ resume }: { resume: Resume }) {
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const rest = visible.filter((s) => s.type !== 'basics');

  return (
    <div className="tpl tpl-ats-compact">
      <DocHeader basics={basics} theme={theme} variant="compact" />
      <div className="tpl-body" data-cols={1}>
        {rest.map((s) => (
          <SectionDispatcher
            key={s.id}
            section={s}
            headerStyle={theme.headerStyle === 'accent-bar' ? 'underline' : theme.headerStyle}
            skillsVariant="inline"
            experienceVariant="compact"
            projectsVariant="compact"
            educationVariant="compact"
          />
        ))}
      </div>
    </div>
  );
}
