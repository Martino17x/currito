import type { Resume, Section } from '../../types/resume';
import { DocHeader } from '../components/DocHeader';
import { SectionDispatcher } from '../components/SectionDispatcher';

export function TechDeveloperTemplate({ resume }: { resume: Resume }) {
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const rest = visible.filter((s) => s.type !== 'basics');

  // Orden optimizado para ingenieros técnicos: Resumen -> Skills -> Experiencia -> Proyectos -> Educación -> otros
  const typePriority: Record<string, number> = {
    summary: 1,
    skills: 2,
    experience: 3,
    projects: 4,
    education: 5,
    certificates: 6,
    languages: 7,
    interests: 8,
    custom: 9,
  };

  const sortedSections = [...rest].sort((a, b) => {
    const pA = typePriority[a.type] ?? 99;
    const pB = typePriority[b.type] ?? 99;
    return pA - pB;
  });

  return (
    <div className="tpl tpl-tech-developer">
      <DocHeader basics={basics} theme={theme} variant="tech" />
      <div className="tpl-body" data-cols={theme.columns}>
        {sortedSections.map((s) => (
          <SectionDispatcher
            key={s.id}
            section={s}
            headerStyle={theme.headerStyle}
            skillsVariant="tags"
            experienceVariant="tech"
            projectsVariant="tech"
          />
        ))}
      </div>
    </div>
  );
}
