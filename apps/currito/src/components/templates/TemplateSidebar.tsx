import type { Resume, Section, SectionType } from '../../types/resume';
import { CanvasBlock, CONTACT_BLOCK_ID, PHOTO_BLOCK_ID } from '../preview/CanvasContext';
import { ContactLine } from './shared';
import { SectionView } from './SectionView';

const SIDEBAR_TYPES = new Set<SectionType>([
  'education',
  'certificates',
  'skills',
  'languages',
  'interests',
]);

/**
 * Plantilla Lateral con Franja Vertical: columna izquierda clara con foto,
 * educación, cursos, habilidades y contacto al pie; columna derecha con bloque
 * superior salvia/acento (nombre, rol y perfil) y experiencia/proyectos debajo.
 */
export function TemplateSidebar({ resume }: { resume: Resume }) {
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const summary = visible.find((s): s is Extract<Section, { type: 'summary' }> => s.type === 'summary');
  const rest = visible.filter((s) => s.type !== 'basics' && s.type !== 'summary');

  const leftSections = rest.filter((s) => SIDEBAR_TYPES.has(s.type));
  const rightSections = rest.filter((s) => !SIDEBAR_TYPES.has(s.type));
  const photoStyle = theme.photoStyle ?? 'rect';

  return (
    <div className="tpl tpl-sidebar">
      <div className="tpl-sidebar-grid">
        <aside className="tpl-sidebar-left">
          {basics?.fields.photo && (
            <CanvasBlock
              blockId={PHOTO_BLOCK_ID}
              label="Foto de perfil"
              editSectionId={basics.id}
              className="tpl-sidebar-photo-wrap"
            >
              <img
                className={`tpl-sidebar-photo tpl-photo-shape--${photoStyle}`}
                src={basics.fields.photo}
                alt=""
              />
            </CanvasBlock>
          )}

          <div className="tpl-sidebar-sections">
            {leftSections.map((s) => (
              <SectionView key={s.id} section={s} headerStyle="simple" />
            ))}
          </div>

          <CanvasBlock
            as="section"
            blockId={CONTACT_BLOCK_ID}
            label="Contacto"
            editSectionId={basics?.id}
            className="sec tpl-sidebar-contact"
          >
            <h2 className="sec-title sec-title--simple">CONTACTO</h2>
            {basics?.fields.email && <p className="tpl-sidebar-contact-item">✉ {basics.fields.email}</p>}
            {basics?.fields.phone && <p className="tpl-sidebar-contact-item">☎ {basics.fields.phone}</p>}
            {basics?.fields.linkedin && <p className="tpl-sidebar-contact-item">👤 {basics.fields.linkedin}</p>}
            {basics?.fields.website && <p className="tpl-sidebar-contact-item">🌐 {basics.fields.website}</p>}
            {basics?.fields.location && <p className="tpl-sidebar-contact-item">📍 {basics.fields.location}</p>}
          </CanvasBlock>
        </aside>

        <div className="tpl-sidebar-right">
          <CanvasBlock
            as="header"
            blockId={basics?.id}
            label="Encabezado / Perfil"
            editSectionId={basics?.id}
            className="tpl-sidebar-hero"
          >
            <h1 className={`doc-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
              {basics?.fields.name}
            </h1>
            {basics?.fields.label && <div className="doc-label">{basics.fields.label}</div>}
            {summary?.text.trim() ? (
              <p className="tpl-sidebar-summary">{summary.text}</p>
            ) : (
              <ContactLine basics={basics} theme={theme} />
            )}
          </CanvasBlock>

          <div className="tpl-sidebar-main" data-cols={theme.columns}>
            {rightSections.map((s) => (
              <SectionView key={s.id} section={s} headerStyle={theme.headerStyle} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
