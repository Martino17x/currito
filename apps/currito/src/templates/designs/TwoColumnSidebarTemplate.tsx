import type { Resume, Section } from '../../types/resume';
import { SidebarBasics } from '../components/SidebarBasics';
import { SectionDispatcher } from '../components/SectionDispatcher';

const SIDEBAR_SECTION_TYPES = new Set(['skills', 'languages', 'certificates', 'interests']);

export function TwoColumnSidebarTemplate({ resume }: { resume: Resume }) {
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const rest = visible.filter((s) => s.type !== 'basics');

  const sidebarSections = rest.filter((s) => SIDEBAR_SECTION_TYPES.has(s.type));
  const mainSections = rest.filter((s) => !SIDEBAR_SECTION_TYPES.has(s.type));

  return (
    <div className="tpl tpl-two-column-sidebar">
      <div className="tpl-two-col-layout">
        <aside className="tpl-sidebar-col">
          <SidebarBasics basics={basics} theme={theme} showPhoto={Boolean(basics?.fields.photo)} />
          <div className="sidebar-sections">
            {sidebarSections.map((s) => (
              <SectionDispatcher
                key={s.id}
                section={s}
                headerStyle="simple"
                skillsVariant="pills"
                className="sidebar-sec"
              />
            ))}
          </div>
        </aside>

        <main className="tpl-main-col">
          <div className="main-sections">
            {mainSections.map((s) => (
              <SectionDispatcher
                key={s.id}
                section={s}
                headerStyle={theme.headerStyle}
                experienceVariant="standard"
                projectsVariant="standard"
                educationVariant="standard"
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
