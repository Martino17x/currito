import type { Resume, Section } from '../../types/resume';
import { ContactLine } from '../components/DocHeader';
import { SectionDispatcher } from '../components/SectionDispatcher';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

export function AndradeMarketingTemplate({ resume }: { resume: Resume }) {
  const { isEditable, updateBasics } = useResumeEditor();
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const rest = visible.filter((s) => s.type !== 'basics');

  const fields = basics?.fields;
  const name = fields?.name ?? '';
  const label = fields?.label ?? '';
  const photo = fields?.photo ?? null;

  return (
    <div className="tpl tpl-andrade-marketing">
      {/* Header con nombre bold a la izquierda y foto rectangular a la derecha */}
      <header className="andrade-header">
        <div className="andrade-header-grid">
          <div className="andrade-header-main">
            {isEditable ? (
              <>
                <InlineEditable
                  as="h1"
                  className={`andrade-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}
                  value={name}
                  onChange={(newName) => updateBasics({ name: newName })}
                  placeholder="ANDRADE FRANCISCO"
                />
                <InlineEditable
                  as="p"
                  className="andrade-label"
                  value={label}
                  onChange={(newLabel) => updateBasics({ label: newLabel })}
                  placeholder="ESPECIALISTA EN MARKETING"
                />
              </>
            ) : (
              <>
                {name && (
                  <h1 className={`andrade-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
                    {name}
                  </h1>
                )}
                {label && <p className="andrade-label">{label}</p>}
              </>
            )}
            <ContactLine basics={basics} theme={theme} className="andrade-contact-line" />
          </div>

          {photo && (
            <div className="andrade-photo-wrap">
              <img
                className="andrade-photo"
                src={photo}
                alt={name ? `Fotografía de ${name}` : 'Foto de perfil'}
                loading="eager"
              />
            </div>
          )}
        </div>

        {/* Doble divisor horizontal característico */}
        <div className="andrade-double-divider" aria-hidden="true">
          <div className="andrade-divider-line-top" />
          <div className="andrade-divider-line-bottom" />
        </div>
      </header>

      {/* Cuerpo principal con soporte para 1 o 2 columnas */}
      <div className="tpl-body andrade-body" data-cols={theme.columns}>
        {rest.map((s) => (
          <SectionDispatcher
            key={s.id}
            section={s}
            headerStyle="accent-bar"
            experienceVariant="standard"
            projectsVariant="tech"
            skillsVariant="pills"
            className="andrade-sec"
          />
        ))}
      </div>
    </div>
  );
}
