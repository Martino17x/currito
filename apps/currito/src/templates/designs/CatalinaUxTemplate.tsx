import type { Resume, Section } from '../../types/resume';
import { SectionDispatcher } from '../components/SectionDispatcher';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

const SIDEBAR_SECTION_TYPES = new Set(['summary', 'languages', 'certificates', 'interests']);

export function CatalinaUxTemplate({ resume }: { resume: Resume }) {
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
    if (fields.linkedin?.trim()) {
      const raw = fields.linkedin.trim();
      const href = raw.startsWith('http') ? raw : `https://${raw}`;
      contactItems.push({
        key: 'linkedin',
        label: 'LinkedIn',
        text: raw.replace(/^https?:\/\//i, ''),
        href,
      });
    }
  }

  return (
    <div className="tpl tpl-catalina-ux">
      <div className="catalina-layout">
        {/* Columna Lateral Sólida Peach / Arena Cálido */}
        <aside className="catalina-sidebar">
          {photo && (
            <div className="catalina-photo-wrap">
              <img
                className="catalina-photo"
                src={photo}
                alt={name ? `Fotografía de ${name}` : 'Foto de perfil'}
                loading="eager"
              />
            </div>
          )}

          {/* Contacto en Barra Lateral */}
          {(!isEditable && contactItems.length > 0) && (
            <section className="catalina-side-sec" aria-label="Contacto">
              <h2 className="catalina-side-title">Contacto</h2>
              <ul className="catalina-contact-list">
                {contactItems.map((item) => (
                  <li key={item.key} className="catalina-contact-item">
                    <span className="catalina-contact-label">{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="catalina-contact-link"
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span className="catalina-contact-val">{item.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {isEditable && (
            <section className="catalina-side-sec" aria-label="Contacto">
              <h2 className="catalina-side-title">Contacto</h2>
              <ul className="catalina-contact-list">
                <li className="catalina-contact-item">
                  <span className="catalina-contact-label">Teléfono</span>
                  <InlineEditable
                    value={fields?.phone ?? ''}
                    onChange={(phone) => updateBasics({ phone })}
                    placeholder="+54 11 1234-5678"
                    className="catalina-contact-val"
                  />
                </li>
                <li className="catalina-contact-item">
                  <span className="catalina-contact-label">Email</span>
                  <InlineEditable
                    value={fields?.email ?? ''}
                    onChange={(email) => updateBasics({ email })}
                    placeholder="email@ejemplo.com"
                    className="catalina-contact-val"
                  />
                </li>
                <li className="catalina-contact-item">
                  <span className="catalina-contact-label">Ubicación</span>
                  <InlineEditable
                    value={fields?.location ?? ''}
                    onChange={(location) => updateBasics({ location })}
                    placeholder="Ciudad, País"
                    className="catalina-contact-val"
                  />
                </li>
                <li className="catalina-contact-item">
                  <span className="catalina-contact-label">LinkedIn</span>
                  <InlineEditable
                    value={fields?.linkedin ?? ''}
                    onChange={(linkedin) => updateBasics({ linkedin })}
                    placeholder="linkedin.com/in/usuario"
                    className="catalina-contact-val"
                  />
                </li>
                <li className="catalina-contact-item">
                  <span className="catalina-contact-label">Web</span>
                  <InlineEditable
                    value={fields?.website ?? ''}
                    onChange={(website) => updateBasics({ website })}
                    placeholder="sitio-web.com"
                    className="catalina-contact-val"
                  />
                </li>
              </ul>
            </section>
          )}

          {/* Secciones del Sidebar (Sobre mí, Idiomas, Intereses, Certificados) */}
          <div className="catalina-sidebar-sections">
            {sidebarSections.map((s) => (
              <SectionDispatcher
                key={s.id}
                section={s}
                headerStyle="simple"
                skillsVariant="pills"
                className="catalina-sec catalina-side-sec"
              />
            ))}
          </div>
        </aside>

        {/* Columna Derecha Principal (Fondo Marfil / Blanco) */}
        <main className="catalina-main">
          <header className="catalina-header">
            {isEditable ? (
              <>
                <InlineEditable
                  as="h1"
                  className={`catalina-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}
                  value={name}
                  onChange={(newName) => updateBasics({ name: newName })}
                  placeholder="Tu nombre completo"
                />
                <InlineEditable
                  as="p"
                  className="catalina-label"
                  value={label}
                  onChange={(newLabel) => updateBasics({ label: newLabel })}
                  placeholder="DISEÑO UX / TÍTULO PROFESIONAL"
                />
              </>
            ) : (
              <>
                {name && (
                  <h1 className={`catalina-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
                    {name}
                  </h1>
                )}
                {label && <p className="catalina-label">{label}</p>}
              </>
            )}
            <div className="catalina-header-divider" aria-hidden="true" />
          </header>

          <div className="catalina-main-sections">
            {mainSections.map((s) => (
              <SectionDispatcher
                key={s.id}
                section={s}
                headerStyle="simple"
                experienceVariant="standard"
                educationVariant="standard"
                skillsVariant="pills"
                projectsVariant="standard"
                className="catalina-sec catalina-main-sec"
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
