import type { Resume, Section } from '../../types/resume';
import { CanvasBlock, PHOTO_BLOCK_ID } from '../preview/CanvasContext';
import { ContactLine } from './shared';
import { SectionView } from './SectionView';

export function TemplateStudent({ resume }: { resume: Resume }) {
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const summary = visible.find((s): s is Extract<Section, { type: 'summary' }> => s.type === 'summary');
  const rest = visible.filter((s) => s.type !== 'basics' && s.type !== 'summary');
  const photoStyle = theme.photoStyle ?? 'circle';

  return (
    <div className="tpl tpl-student">
      <header className="tpl-student-banner">
        <CanvasBlock
          blockId={basics?.id}
          label="Datos personales"
          editSectionId={basics?.id}
          className="tpl-student-banner-main"
        >
          <span className="tpl-student-tag">PERFIL ESTUDIANTE / PRIMER EMPLEO</span>
          <h1 className={`doc-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
            {basics?.fields.name}
          </h1>
          {basics?.fields.label && <div className="doc-label">{basics.fields.label}</div>}
          <ContactLine basics={basics} theme={theme} />
        </CanvasBlock>
        {basics?.fields.photo && (
          <CanvasBlock
            blockId={PHOTO_BLOCK_ID}
            label="Foto de perfil"
            editSectionId={basics.id}
            className="tpl-student-photo-slot"
          >
            <img
              className={`tpl-student-photo tpl-photo-shape--${photoStyle}`}
              src={basics.fields.photo}
              alt=""
            />
          </CanvasBlock>
        )}
      </header>

      {summary?.text.trim() && (
        <CanvasBlock
          blockId={summary.id}
          label={summary.title || 'Resumen'}
          editSectionId={summary.id}
          className="tpl-student-summary-card"
        >
          <strong>{summary.title}:</strong> {summary.text}
        </CanvasBlock>
      )}

      <div className="tpl-body tpl-student-body" data-cols={theme.columns}>
        {rest.map((s) => (
          <SectionView key={s.id} section={s} headerStyle={theme.headerStyle} />
        ))}
      </div>
    </div>
  );
}
