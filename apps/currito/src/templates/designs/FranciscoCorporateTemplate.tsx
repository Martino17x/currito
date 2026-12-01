import type { Resume, Section } from '../../types/resume';
import { SectionDispatcher } from '../components/SectionDispatcher';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

const SIDEBAR_SECTION_TYPES = new Set(['summary', 'skills', 'languages', 'certificates', 'interests']);

export function FranciscoCorporateTemplate({ resume }: { resume: Resume }) {
  const { isEditable, updateBasics } = useResumeEditor();
  const { theme } = resume;
  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const rest = visible.filter((s) => s.type !== 'basics');

  const fields = basics?.fields;
  const name = fields?.name ?? '';
  const label = fields?.label ?? '';
  const photo = fields?.photo ?? null;

  const sidebarSections = rest.filter((s) => SIDEBAR_SECTION_TYPES.has(s.type));
  const mainSections = rest.filter((s) => !SIDEBAR_SECTION_TYPES.has(s.type));

  const contactItems: {
    key: string;
    label: string;
    text: string;
    href?: string;
  }[] = [];

  if (fields) {
    if (fields.phone?.trim()) {
      contactItems.push({
        key: 'phone',
        label: 'Teléfono',
        text: fields.phone.trim(),
        href: `tel:${fields.phone.replace(/[^\d+]/g, '')}`,
      });
    }
    if (fields.email?.trim()) {
      contactItems.push({
        key: 'email',
        label: 'Email',
        text: fields.email.trim(),
        href: `mailto:${fields.email.trim()}`,
      });
    }
    if (fields.location?.trim()) {
      contactItems.push({
        key: 'loc',
        label: 'Ubicación',
        text: fields.location.trim(),
      });
    }
    if (fields.linkedin?.trim()) {
      const raw = fields.linkedin.trim();
      const href = raw.startsWith('http') ? raw : `https://${raw}`;
      contactItems.push({
        key: 'linkedin',
        label: 'LinkedIn',
        text: raw.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//i, 'in/'),
        href,
      });
    }
    if (fields.website?.trim()) {
      const raw = fields.website.trim();
      const href = raw.startsWith('http') ? raw : `https://${raw}`;
      contactItems.push({
        key: 'web',
        label: 'Sitio Web',
        text: raw.replace(/^https?:\/\//i, ''),
        href,
      });
    }
  }

  return (
    <div className="tpl tpl-francisco-corporate">
      <div className="corporate-layout">
        {/* Columna lateral Deep Navy */}
        <aside className="corporate-sidebar">
          {photo && (
            <div className="corporate-photo-wrap">
              <img
                className="corporate-photo"
                src={photo}
                alt={name ? `Fotografía de ${name}` : 'Foto de perfil'}
                loading="eager"
              />
            </div>
          )}

          {/* Contacto en Barra Lateral Navy */}
          {(!isEditable && contactItems.length > 0) && (
            <section className="corporate-side-sec" aria-label="Contacto">
              <h2 className="corporate-side-title">Contacto</h2>
              <ul className="corporate-contact-list">
                {contactItems.map((item) => (
                  <li key={item.key} className="corporate-contact-item">
                    <span className="corporate-contact-label">{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="corporate-contact-link"
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span className="corporate-contact-val">{item.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {isEditable && (
            <section className="corporate-side-sec" aria-label="Contacto">
              <h2 className="corporate-side-title">Contacto</h2>
              <ul className="corporate-contact-list">
                <li className="corporate-contact-item">
                  <span className="corporate-contact-label">Teléfono</span>
                  <InlineEditable
                    value={fields?.phone ?? ''}
                    onChange={(phone) => updateBasics({ phone })}
                    placeholder="+54 11 1234-5678"
                    className="corporate-contact-val"
                  />
                </li>
                <li className="corporate-contact-item">
                  <span className="corporate-contact-label">Email</span>
                  <InlineEditable
                    value={fields?.email ?? ''}
                    onChange={(email) => updateBasics({ email })}
                    placeholder="email@ejemplo.com"
                    className="corporate-contact-val"
                  />
                </li>
                <li className="corporate-contact-item">
                  <span className="corporate-contact-label">Ubicación</span>
                  <InlineEditable
                    value={fields?.location ?? ''}
                    onChange={(location) => updateBasics({ location })}
                    placeholder="Ciudad, País"
                    className="corporate-contact-val"
                  />
                </li>
                <li className="corporate-contact-item">
                  <span className="corporate-contact-label">LinkedIn</span>
                  <InlineEditable
                    value={fields?.linkedin ?? ''}
                    onChange={(linkedin) => updateBasics({ linkedin })}
                    placeholder="linkedin.com/in/usuario"
                    className="corporate-contact-val"
                  />
                </li>
                <li className="corporate-contact-item">
                  <span className="corporate-contact-label">Web</span>
                  <InlineEditable
                    value={fields?.website ?? ''}
                    onChange={(website) => updateBasics({ website })}
                    placeholder="sitio-web.com"
                    className="corporate-contact-val"
                  />
                </li>
              </ul>
            </section>
          )}

          <div className="corporate-sidebar-sections">
            {sidebarSections.map((s) => (
              <SectionDispatcher
                key={s.id}
                section={s}
                headerStyle="simple"
                skillsVariant="tags"
                className="corporate-sec corporate-sidebar-sec"
              />
            ))}
          </div>
        </aside>

        {/* Columna derecha ejecutiva */}
        <main className="corporate-main">
          <header className="corporate-header">
            {isEditable ? (
              <>
                <InlineEditable
                  as="h1"
                  className={`corporate-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}
                  value={name}
                  onChange={(newName) => updateBasics({ name: newName })}
                  placeholder="FRANCISCO MERCADO"
                />
                <div className="corporate-badge-wrap">
                  <InlineEditable
                    as="span"
                    className="corporate-role-badge"
                    value={label}
                    onChange={(newLabel) => updateBasics({ label: newLabel })}
                    placeholder="CONTADOR PÚBLICO"
                  />
                </div>
              </>
            ) : (
              <>
                {name && (
                  <h1 className={`corporate-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
                    {name}
                  </h1>
                )}
                {label && (
                  <div className="corporate-badge-wrap">
                    <span className="corporate-role-badge">{label}</span>
                  </div>
                )}
              </>
            )}
            <div className="corporate-header-divider" aria-hidden="true" />
          </header>

          <div className="corporate-main-sections">
            {mainSections.map((s) => (
              <SectionDispatcher
                key={s.id}
                section={s}
                headerStyle="accent-bar"
                experienceVariant="standard"
                educationVariant="standard"
                projectsVariant="standard"
                className="corporate-sec corporate-main-sec"
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
