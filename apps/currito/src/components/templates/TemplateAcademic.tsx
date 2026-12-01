import type { Resume, Section } from '../../types/resume';
import { ContactLine } from './shared';
import { SectionView } from './SectionView';

/**
 * Plantilla Académica (Normas APA 7.ª edición):
 * - Encabezado sobrio centrado con línea divisoria clásica
 * - Títulos con jerarquía formal académica
 * - Sangría francesa (hanging indent) en entradas y proyectos/publicaciones
 */
export function TemplateAcademic({ resume }: { resume: Resume }) {
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const rest = visible.filter((s) => s.type !== 'basics');

  return (
    <div className="tpl tpl-academic">
      <header className="doc-header">
        <div className="doc-header-grid" style={{ justifyContent: 'center' }}>
          {basics?.fields.photo && <img className="doc-photo" src={basics.fields.photo} alt="" />}
          <div className="doc-header-main">
            <h1 className={`doc-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
              {basics?.fields.name}
            </h1>
            {basics?.fields.label && <div className="doc-label">{basics.fields.label}</div>}
            <ContactLine basics={basics} theme={theme} />
          </div>
        </div>
      </header>
      <div className="tpl-body" data-cols={theme.columns}>
        {rest.map((s) => (
          <SectionView key={s.id} section={s} headerStyle="underline" />
        ))}
      </div>
    </div>
  );
}
