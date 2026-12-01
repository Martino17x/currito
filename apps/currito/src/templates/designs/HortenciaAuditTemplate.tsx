import type { Resume, Section } from '../../types/resume';
import { SectionDispatcher } from '../components/SectionDispatcher';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

const SIDEBAR_SECTION_TYPES = new Set(['summary', 'languages', 'certificates', 'interests']);

export function HortenciaAuditTemplate({ resume }: { resume: Resume }) {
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
    <div className="tpl tpl-hortencia-audit">
      <div className="hortencia-layout">
        {/* Barra lateral envolvente lila con onda suave */}
        <aside className="hortencia-sidebar">
          {photo && (
            <div className="hortencia-photo-wrap">
              <img
                className="hortencia-photo"
                src={photo}
                alt={name ? `Fotografía de ${name}` : 'Foto de perfil'}
                loading="eager"
              />
            </div>
          )}

          {/* Contacto en Barra Lateral Lila */}
          {(!isEditable && contactItems.length > 0) && (
            <section className="hortencia-side-sec" aria-label="Contacto">
              <h2 className="hortencia-side-title">Contacto</h2>
              <ul className="hortencia-contact-list">
                {contactItems.map((item) => (
                  <li key={item.key} className="hortencia-contact-item">
                    <span className="hortencia-contact-label">{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="hortencia-contact-link"
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span className="hortencia-contact-val">{item.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {isEditable && (
            <section className="hortencia-side-sec" aria-label="Contacto">
              <h2 className="hortencia-side-title">Contacto</h2>
              <ul className="hortencia-contact-list">
                <li className="hortencia-contact-item">
                  <span className="hortencia-contact-label">Teléfono</span>
                  <InlineEditable
                    value={fields?.phone ?? ''}
                    onChange={(phone) => updateBasics({ phone })}
                    placeholder="+54 11 1234-5678"
                    className="hortencia-contact-val"
                  />
                </li>
                <li className="hortencia-contact-item">
                  <span className="hortencia-contact-label">Email</span>
                  <InlineEditable
                    value={fields?.email ?? ''}
                    onChange={(email) => updateBasics({ email })}
                    placeholder="email@ejemplo.com"
                    className="hortencia-contact-val"
                  />
                </li>
                <li className="hortencia-contact-item">
                  <span className="hortencia-contact-label">Ubicación</span>
                  <InlineEditable
                    value={fields?.location ?? ''}
                    onChange={(location) => updateBasics({ location })}
                    placeholder="Ciudad, País"
                    className="hortencia-contact-val"
                  />
                </li>
                <li className="hortencia-contact-item">
                  <span className="hortencia-contact-label">LinkedIn</span>
                  <InlineEditable
                    value={fields?.linkedin ?? ''}
                    onChange={(linkedin) => updateBasics({ linkedin })}
                    placeholder="linkedin.com/in/usuario"
                    className="hortencia-contact-val"
                  />
                </li>
                <li className="hortencia-contact-item">
                  <span className="hortencia-contact-label">Web</span>
                  <InlineEditable
                    value={fields?.website ?? ''}
                    onChange={(website) => updateBasics({ website })}
                    placeholder="sitio-web.com"
                    className="hortencia-contact-val"
                  />
                </li>
              </ul>
            </section>
          )}

          <div className="hortencia-sidebar-sections">
            {sidebarSections.map((s) => (
              <SectionDispatcher
                key={s.id}
                section={s}
                headerStyle="simple"
                skillsVariant="tags"
                className="hortencia-sec hortencia-sidebar-sec"
              />
            ))}
          </div>
        </aside>

        {/* Columna derecha amplia y limpia */}
        <main className="hortencia-main">
          <header className="hortencia-header">
            {isEditable ? (
              <>
                <InlineEditable
                  as="h1"
                  className={`hortencia-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}
                  value={name}
                  onChange={(newName) => updateBasics({ name: newName })}
                  placeholder="Hortencia Márquez"
                />
                <InlineEditable
                  as="p"
                  className="hortencia-label"
                  value={label}
                  onChange={(newLabel) => updateBasics({ label: newLabel })}
                  placeholder="Contadora pública / Auditora"
                />
              </>
            ) : (
              <>
                {name && (
                  <h1 className={`hortencia-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
                    {name}
                  </h1>
                )}
                {label && <p className="hortencia-label">{label}</p>}
              </>
            )}
            <div className="hortencia-header-divider" aria-hidden="true" />
          </header>

          <div className="hortencia-main-sections">
            {mainSections.map((s) => (
              <SectionDispatcher
                key={s.id}
                section={s}
                headerStyle="accent-bar"
                experienceVariant="standard"
                educationVariant="standard"
                skillsVariant="tags"
                projectsVariant="standard"
                className="hortencia-sec hortencia-main-sec"
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
