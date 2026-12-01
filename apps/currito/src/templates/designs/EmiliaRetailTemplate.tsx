import type { Resume, Section } from '../../types/resume';
import { SectionDispatcher } from '../components/SectionDispatcher';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

const SIDEBAR_SECTION_TYPES = new Set(['summary', 'education', 'languages', 'certificates', 'interests']);

export function EmiliaRetailTemplate({ resume }: { resume: Resume }) {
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
    <div className="tpl tpl-emilia-retail">
      <div className="emilia-layout">
        {/* Columna Izquierda Arena Cálido */}
        <aside className="emilia-sidebar">
          {photo && (
            <div className="emilia-photo-wrap">
              <img
                className="emilia-photo"
                src={photo}
                alt={name ? `Fotografía de ${name}` : 'Foto de perfil'}
                loading="eager"
              />
            </div>
          )}

          {/* Contacto en Barra Lateral Cálida */}
          {(!isEditable && contactItems.length > 0) && (
            <section className="emilia-side-sec" aria-label="Contacto">
              <h2 className="emilia-side-title">Contacto</h2>
              <ul className="emilia-contact-list">
                {contactItems.map((item) => (
                  <li key={item.key} className="emilia-contact-item">
                    <span className="emilia-contact-label">{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="emilia-contact-link"
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span className="emilia-contact-val">{item.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {isEditable && (
            <section className="emilia-side-sec" aria-label="Contacto">
              <h2 className="emilia-side-title">Contacto</h2>
              <ul className="emilia-contact-list">
                <li className="emilia-contact-item">
                  <span className="emilia-contact-label">Teléfono</span>
                  <InlineEditable
                    value={fields?.phone ?? ''}
                    onChange={(phone) => updateBasics({ phone })}
                    placeholder="+54 11 1234-5678"
                    className="emilia-contact-val"
                  />
                </li>
                <li className="emilia-contact-item">
                  <span className="emilia-contact-label">Email</span>
                  <InlineEditable
                    value={fields?.email ?? ''}
                    onChange={(email) => updateBasics({ email })}
                    placeholder="email@ejemplo.com"
                    className="emilia-contact-val"
                  />
                </li>
                <li className="emilia-contact-item">
                  <span className="emilia-contact-label">Ubicación</span>
                  <InlineEditable
                    value={fields?.location ?? ''}
                    onChange={(location) => updateBasics({ location })}
                    placeholder="Ciudad, País"
                    className="emilia-contact-val"
                  />
                </li>
                <li className="emilia-contact-item">
                  <span className="emilia-contact-label">LinkedIn</span>
                  <InlineEditable
                    value={fields?.linkedin ?? ''}
                    onChange={(linkedin) => updateBasics({ linkedin })}
                    placeholder="linkedin.com/in/usuario"
                    className="emilia-contact-val"
                  />
                </li>
                <li className="emilia-contact-item">
                  <span className="emilia-contact-label">Web</span>
                  <InlineEditable
                    value={fields?.website ?? ''}
                    onChange={(website) => updateBasics({ website })}
                    placeholder="sitio-web.com"
                    className="emilia-contact-val"
                  />
                </li>
              </ul>
            </section>
          )}

          <div className="emilia-sidebar-sections">
            {sidebarSections.map((s) => (
              <SectionDispatcher
                key={s.id}
                section={s}
                headerStyle="underline"
                educationVariant="editorial"
                skillsVariant="tags"
                className="emilia-sec emilia-sidebar-sec"
              />
            ))}
          </div>
        </aside>

        {/* Columna Derecha Principal */}
        <main className="emilia-main">
          <header className="emilia-header">
            {isEditable ? (
              <>
                <InlineEditable
                  as="h1"
                  className={`emilia-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}
                  value={name}
                  onChange={(newName) => updateBasics({ name: newName })}
                  placeholder="Emilia Ramírez"
                />
                <InlineEditable
                  as="p"
                  className="emilia-label"
                  value={label}
                  onChange={(newLabel) => updateBasics({ label: newLabel })}
                  placeholder="ATENCIÓN AL CLIENTE / RETAIL"
                />
              </>
            ) : (
              <>
                {name && (
                  <h1 className={`emilia-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
                    {name}
                  </h1>
                )}
                {label && <p className="emilia-label">{label}</p>}
              </>
            )}
            <div className="emilia-header-divider" aria-hidden="true" />
          </header>

          <div className="emilia-main-sections">
            {mainSections.map((s) => (
              <SectionDispatcher
                key={s.id}
                section={s}
                headerStyle="underline"
                experienceVariant="editorial"
                educationVariant="editorial"
                skillsVariant="tags"
                projectsVariant="standard"
                className="emilia-sec emilia-main-sec"
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
