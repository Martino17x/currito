import type { Resume, Section } from '../../types/resume';
import { DocHeader } from '../components/DocHeader';
import { SectionDispatcher } from '../components/SectionDispatcher';

export function EditorialSerifTemplate({ resume }: { resume: Resume }) {
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const rest = visible.filter((s) => s.type !== 'basics');

  return (
    <div className="tpl tpl-editorial-serif">
      <DocHeader basics={basics} theme={theme} variant="editorial" />
      <div className="tpl-body" data-cols={theme.columns}>
        {rest.map((s) => (
          <SectionDispatcher
            key={s.id}
            section={s}
            headerStyle={theme.headerStyle === 'accent-bar' ? 'underline' : theme.headerStyle}
            skillsVariant="inline"
            experienceVariant="editorial"
            projectsVariant="standard"
            educationVariant="editorial"
          />
        ))}
      </div>
    </div>
  );
}
