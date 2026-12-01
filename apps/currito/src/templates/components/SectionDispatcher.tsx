import type { Section } from '../../types/resume';
import type { HeaderStyle } from '../../types/theme';
import { SectionHeading } from './SectionHeading';
import { ExperienceTimeline } from './ExperienceTimeline';
import { EducationList } from './EducationItem';
import { ProjectsList } from './ProjectCard';
import { SkillBadges } from './SkillBadges';
import { LanguageList } from './LanguageList';
import { CertificateList } from './CertificateItem';
import { SectionBoundingBox } from '../../components/preview/SectionBoundingBox';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

export interface SectionDispatcherProps {
  section: Section;
  headerStyle?: HeaderStyle;
  className?: string;
  skillsVariant?: 'pills' | 'inline' | 'tags' | 'compact' | 'bars';
  experienceVariant?: 'standard' | 'compact' | 'tech' | 'editorial';
  projectsVariant?: 'standard' | 'card' | 'tech' | 'compact';
  educationVariant?: 'standard' | 'compact' | 'editorial';
  hideTitle?: boolean;
  isFirst?: boolean;
  isLast?: boolean;
}

export function SectionDispatcher({
  section,
  headerStyle = 'accent-bar',
  className = '',
  skillsVariant = 'inline',
  experienceVariant = 'standard',
  projectsVariant = 'standard',
  educationVariant = 'standard',
  hideTitle = false,
  isFirst,
  isLast,
}: SectionDispatcherProps) {
  const { isEditable, updateSectionText, updateSectionItem } = useResumeEditor();

  const renderContent = () => {
    switch (section.type) {
      case 'basics':
        return null;

      case 'summary': {
        if (!section.text.trim() && !isEditable) return null;
        return (
          <section className={`sec sec-summary ${className}`.trim()}>
            {!hideTitle && (
              <SectionHeading style={headerStyle} sectionId={section.id} title={section.title}>
                {section.title}
              </SectionHeading>
            )}
            {isEditable ? (
              <InlineEditable
                multiline
                as="p"
                className="text-value"
                value={section.text}
                onChange={(text) => updateSectionText(section.id, text)}
                placeholder="Escribí un resumen profesional conciso destacando tus fortalezas y objetivos..."
              />
            ) : (
              <p className="text-value">{section.text}</p>
            )}
          </section>
        );
      }

      case 'experience': {
        const items = section.items.filter(
          (i) => i.position.trim() || i.company.trim() || i.summary.trim() || i.highlights.length > 0,
        );
        if (!items.length && !isEditable) return null;
        return (
          <section className={`sec sec-experience ${className}`.trim()}>
            {!hideTitle && (
              <SectionHeading style={headerStyle} sectionId={section.id} title={section.title}>
                {section.title}
              </SectionHeading>
            )}
            <ExperienceTimeline
              items={section.items}
              sectionId={section.id}
              variant={experienceVariant}
            />
          </section>
        );
      }

      case 'education': {
        const items = section.items.filter(
          (i) => i.degree.trim() || i.institution.trim() || i.description.trim(),
        );
        if (!items.length && !isEditable) return null;
        return (
          <section className={`sec sec-education ${className}`.trim()}>
            {!hideTitle && (
              <SectionHeading style={headerStyle} sectionId={section.id} title={section.title}>
                {section.title}
              </SectionHeading>
            )}
            <EducationList
              items={section.items}
              sectionId={section.id}
              variant={educationVariant}
            />
          </section>
        );
      }

      case 'skills': {
        const groups = section.groups.filter((g) => g.name.trim() || g.keywords.length > 0);
        if (!groups.length && !isEditable) return null;
        return (
          <section className={`sec sec-skills ${className}`.trim()}>
            {!hideTitle && (
              <SectionHeading style={headerStyle} sectionId={section.id} title={section.title}>
                {section.title}
              </SectionHeading>
            )}
            <SkillBadges
              groups={section.groups}
              sectionId={section.id}
              variant={skillsVariant}
            />
          </section>
        );
      }

      case 'languages': {
        const items = section.items.filter((i) => i.language.trim() || i.level.trim());
        if (!items.length && !isEditable) return null;
        return (
          <section className={`sec sec-languages ${className}`.trim()}>
            {!hideTitle && (
              <SectionHeading style={headerStyle} sectionId={section.id} title={section.title}>
                {section.title}
              </SectionHeading>
            )}
            <LanguageList items={section.items} sectionId={section.id} />
          </section>
        );
      }

      case 'projects': {
        const items = section.items.filter(
          (i) => i.name.trim() || i.summary.trim() || i.highlights.length > 0,
        );
        if (!items.length && !isEditable) return null;
        return (
          <section className={`sec sec-projects ${className}`.trim()}>
            {!hideTitle && (
              <SectionHeading style={headerStyle} sectionId={section.id} title={section.title}>
                {section.title}
              </SectionHeading>
            )}
            <ProjectsList
              items={section.items}
              sectionId={section.id}
              variant={projectsVariant}
            />
          </section>
        );
      }

      case 'certificates': {
        const items = section.items.filter((i) => i.name.trim() || i.issuer.trim());
        if (!items.length && !isEditable) return null;
        return (
          <section className={`sec sec-certificates ${className}`.trim()}>
            {!hideTitle && (
              <SectionHeading style={headerStyle} sectionId={section.id} title={section.title}>
                {section.title}
              </SectionHeading>
            )}
            <CertificateList items={section.items} sectionId={section.id} />
          </section>
        );
      }

      case 'interests': {
        if (!section.items.length && !isEditable) return null;
        const itemsStr = section.items.join(', ');
        return (
          <section className={`sec sec-interests ${className}`.trim()}>
            {!hideTitle && (
              <SectionHeading style={headerStyle} sectionId={section.id} title={section.title}>
                {section.title}
              </SectionHeading>
            )}
            {isEditable ? (
              <InlineEditable
                as="p"
                className="inline-list"
                value={itemsStr}
                onChange={(val) => {
                  const arr = val.split(',').map((s) => s.trim()).filter(Boolean);
                  useResumeEditor().updateSection(section.id, (s) => ({
                    ...s,
                    items: arr,
                  } as Section));
                }}
                placeholder="Intereses separados por coma (ej: Fotografía, Ajedrez, Senderismo)"
              />
            ) : (
              <p className="inline-list">{itemsStr}</p>
            )}
          </section>
        );
      }

      case 'custom': {
        const items = section.items.filter((i) => i.heading.trim() || i.value.trim());
        if (!items.length && !isEditable) return null;
        return (
          <section className={`sec sec-custom ${className}`.trim()}>
            {!hideTitle && (
              <SectionHeading style={headerStyle} sectionId={section.id} title={section.title}>
                {section.title}
              </SectionHeading>
            )}
            {section.items.map((item) => (
              <article className="entry" key={item.id}>
                {isEditable ? (
                  <>
                    <InlineEditable
                      as="h3"
                      className="entry-title"
                      value={item.heading}
                      onChange={(heading) => updateSectionItem(section.id, item.id, { heading })}
                      placeholder="Título del ítem personalizado"
                    />
                    <InlineEditable
                      multiline
                      as="p"
                      className="text-value"
                      value={item.value}
                      onChange={(value) => updateSectionItem(section.id, item.id, { value })}
                      placeholder="Descripción o contenido..."
                    />
                  </>
                ) : (
                  <>
                    <h3 className="entry-title">
                      {item.url ? (
                        <a className="entry-link" href={item.url} target="_blank" rel="noopener noreferrer">
                          {item.heading}
                        </a>
                      ) : (
                        item.heading
                      )}
                    </h3>
                    <p className="text-value">{item.value}</p>
                  </>
                )}
              </article>
            ))}
          </section>
        );
      }
    }
  };

  const content = renderContent();
  if (!content) return null;

  return (
    <SectionBoundingBox
      section={section}
      isFirst={isFirst}
      isLast={isLast}
    >
      {content}
    </SectionBoundingBox>
  );
}
