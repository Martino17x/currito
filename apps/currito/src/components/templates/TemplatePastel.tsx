import type { Resume, Section, SectionType } from '../../types/resume';
import { CanvasBlock, CONTACT_BLOCK_ID, PHOTO_BLOCK_ID } from '../preview/CanvasContext';
import { SectionView } from './SectionView';

const SIDEBAR_TYPES = new Set<SectionType>([
  'skills',
  'languages',
  'certificates',
  'interests',
]);

export function TemplatePastel({ resume }: { resume: Resume }) {
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const summary = visible.find((s): s is Extract<Section, { type: 'summary' }> => s.type === 'summary');
  const rest = visible.filter((s) => s.type !== 'basics' && s.type !== 'summary');

  const leftSections = rest.filter((s) => SIDEBAR_TYPES.has(s.type));
  const rightSections = rest.filter((s) => !SIDEBAR_TYPES.has(s.type));
  const photoStyle = theme.photoStyle ?? 'circle';

  return (
    <div className="tpl tpl-pastel">
      <div className="tpl-pastel-blob tpl-pastel-blob--top" aria-hidden="true" />
      <div className="tpl-pastel-blob tpl-pastel-blob--bottom" aria-hidden="true" />
      <div className="tpl-pastel-grid">
        <aside className="tpl-pastel-left">
          <CanvasBlock
            blockId={PHOTO_BLOCK_ID}
            label="Foto de perfil"
            editSectionId={basics?.id}
            className="tpl-pastel-photo-wrap"
          >
            {basics?.fields.photo ? (
              <img
                className={`tpl-pastel-photo tpl-photo-shape--${photoStyle}`}
                src={basics.fields.photo}
                alt=""
              />
            ) : (
              <div className="tpl-pastel-avatar">
                {(basics?.fields.name || 'CV')
                  .split(' ')
                  .slice(0, 2)
                  .map((p) => p[0])
                  .join('')}
              </div>
            )}
          </CanvasBlock>

          {summary?.text.trim() && (
            <CanvasBlock
              as="section"
              blockId={summary.id}
              label={summary.title || 'Sobre mí'}
              editSectionId={summary.id}
              className="sec tpl-pastel-about"
            >
              <h2 className="sec-title sec-title--simple">SOBRE MÍ</h2>
              <p className="text-value">{summary.text}</p>
            </CanvasBlock>
          )}

          <CanvasBlock
            as="section"
            blockId={CONTACT_BLOCK_ID}
            label="Contacto"
            editSectionId={basics?.id}
            className="sec tpl-pastel-contact"
          >
            <h2 className="sec-title sec-title--simple">CONTACTO</h2>
            {basics?.fields.phone && <p className="tpl-pastel-contact-item">☎ {basics.fields.phone}</p>}
            {basics?.fields.email && <p className="tpl-pastel-contact-item">✉ {basics.fields.email}</p>}
            {basics?.fields.location && <p className="tpl-pastel-contact-item">📍 {basics.fields.location}</p>}
            {basics?.fields.linkedin && <p className="tpl-pastel-contact-item">🔗 {basics.fields.linkedin}</p>}
            {basics?.fields.website && <p className="tpl-pastel-contact-item">🌐 {basics.fields.website}</p>}
          </CanvasBlock>

          {leftSections.map((s) => (
            <SectionView key={s.id} section={s} headerStyle="simple" />
          ))}
        </aside>

        <div className="tpl-pastel-right">
          <CanvasBlock
            as="header"
            blockId={basics?.id}
            label="Datos personales"
            editSectionId={basics?.id}
            className="tpl-pastel-header"
          >
            <h1 className={`doc-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
              {basics?.fields.name}
            </h1>
            {basics?.fields.label && <span className="tpl-pastel-pill">{basics.fields.label}</span>}
          </CanvasBlock>

          <div className="tpl-pastel-main" data-cols={theme.columns}>
            {rightSections.map((s) => (
              <SectionView key={s.id} section={s} headerStyle={theme.headerStyle} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
