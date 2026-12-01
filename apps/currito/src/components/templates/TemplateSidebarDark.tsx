import type { Resume, Section, SectionType } from '../../types/resume';
import { CanvasBlock, CONTACT_BLOCK_ID, PHOTO_BLOCK_ID } from '../preview/CanvasContext';
import { SectionView } from './SectionView';

const SIDEBAR_TYPES = new Set<SectionType>([
  'education',
  'certificates',
  'skills',
  'languages',
  'interests',
]);

export function TemplateSidebarDark({ resume }: { resume: Resume }) {
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const summary = visible.find((s): s is Extract<Section, { type: 'summary' }> => s.type === 'summary');
  const rest = visible.filter((s) => s.type !== 'basics' && s.type !== 'summary');

  const leftSections = rest.filter((s) => SIDEBAR_TYPES.has(s.type));
  const rightSections = rest.filter((s) => !SIDEBAR_TYPES.has(s.type));
  const photoStyle = theme.photoStyle ?? 'circle';

  return (
    <div className="tpl tpl-sidebar-dark">
      <div className="tpl-sdark-grid">
        <aside className="tpl-sdark-left">
          <CanvasBlock
            blockId={PHOTO_BLOCK_ID}
            label="Foto de perfil"
            editSectionId={basics?.id}
            className="tpl-sdark-photo-wrap"
          >
            {basics?.fields.photo ? (
              <img
                className={`tpl-sdark-photo tpl-photo-shape--${photoStyle}`}
                src={basics.fields.photo}
                alt=""
              />
            ) : (
              <div className="tpl-sdark-avatar">
                {(basics?.fields.name || 'CV')
                  .split(' ')
                  .slice(0, 2)
                  .map((p) => p[0])
                  .join('')}
              </div>
            )}
          </CanvasBlock>

          <CanvasBlock
            as="section"
            blockId={CONTACT_BLOCK_ID}
            label="Contacto"
            editSectionId={basics?.id}
            className="sec tpl-sdark-contact"
          >
            <h2 className="sec-title sec-title--simple">CONTACTO</h2>
            {basics?.fields.phone && <p className="tpl-sdark-contact-item">☎ {basics.fields.phone}</p>}
            {basics?.fields.email && <p className="tpl-sdark-contact-item">✉ {basics.fields.email}</p>}
            {basics?.fields.location && <p className="tpl-sdark-contact-item">📍 {basics.fields.location}</p>}
            {basics?.fields.linkedin && <p className="tpl-sdark-contact-item">🔗 {basics.fields.linkedin}</p>}
            {basics?.fields.website && <p className="tpl-sdark-contact-item">🌐 {basics.fields.website}</p>}
          </CanvasBlock>

          <div className="tpl-sdark-left-secs">
            {leftSections.map((s) => (
              <SectionView key={s.id} section={s} headerStyle={theme.headerStyle} />
            ))}
          </div>
        </aside>

        <div className="tpl-sdark-right">
          <CanvasBlock
            as="header"
            blockId={basics?.id}
            label="Datos personales"
            editSectionId={basics?.id}
            className="tpl-sdark-header"
          >
            <h1 className={`doc-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
              {basics?.fields.name}
            </h1>
            {basics?.fields.label && <div className="doc-label">{basics.fields.label}</div>}
          </CanvasBlock>

          <div className="tpl-sdark-main" data-cols={theme.columns}>
            {summary && <SectionView section={summary} headerStyle={theme.headerStyle} />}
            {rightSections.map((s) => (
              <SectionView key={s.id} section={s} headerStyle={theme.headerStyle} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
