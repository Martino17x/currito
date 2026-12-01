import type { Resume, Section } from '../../types/resume';
import { SectionDispatcher } from '../components/SectionDispatcher';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

const SIDEBAR_SECTION_TYPES = new Set(['summary', 'education', 'languages', 'certificates', 'interests']);

export function CarlaSalesTemplate({ resume }: { resume: Resume }) {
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
        text: raw.replace(/^https?:\/\//i, 'in/'),
        href,
      });
    }
  }

  return (
    <div className="tpl tpl-carla-sales">
      <div className="carla-layout">
        {/* Barra lateral izquierda blush suave */}
        <aside className="carla-sidebar">
          {photo && (
            <div className="carla-photo-wrap">
              <img
                className="carla-photo"
                src={photo}
                alt={name ? `Fotografía de ${name}` : 'Foto de perfil'}
                loading="eager"
              />
            </div>
          )}

          <div className="carla-profile-info">
            {isEditable ? (
              <>
                <InlineEditable
                  as="h1"
                  className={`carla-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}
                  value={name}
                  onChange={(newName) => updateBasics({ name: newName })}
                  placeholder="CARLA RODRÍGUEZ"
                />
                <div className="carla-badge-wrap">
                  <InlineEditable
                    as="span"
                    className="carla-role-badge"
                    value={label}
                    onChange={(newLabel) => updateBasics({ label: newLabel })}
                    placeholder="VENDEDORA | ASISTENTE"
                  />
                </div>
              </>
            ) : (
              <>
                {name && (
                  <h1 className={`carla-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
                    {name}
                  </h1>
                )}
                {label && (
                  <div className="carla-badge-wrap">
                    <span className="carla-role-badge">{label}</span>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Contacto en Tarjeta Suave */}
          {(!isEditable && contactItems.length > 0) && (
            <div className="carla-contact-card">
              <h2 className="carla-sec-pill">Contacto</h2>
              <ul className="carla-contact-list">
                {contactItems.map((item) => (
                  <li key={item.key} className="carla-contact-item">
                    <span className="carla-contact-label">{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="carla-contact-link"
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span className="carla-contact-val">{item.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {isEditable && (
            <div className="carla-contact-card">
              <h2 className="carla-sec-pill">Contacto</h2>
              <ul className="carla-contact-list">
                <li className="carla-contact-item">
                  <span className="carla-contact-label">Teléfono</span>
                  <InlineEditable
                    value={fields?.phone ?? ''}
                    onChange={(phone) => updateBasics({ phone })}
                    placeholder="+54 11 1234-5678"
                    className="carla-contact-val"
                  />
                </li>
                <li className="carla-contact-item">
                  <span className="carla-contact-label">Email</span>
                  <InlineEditable
                    value={fields?.email ?? ''}
                    onChange={(email) => updateBasics({ email })}
                    placeholder="email@ejemplo.com"
                    className="carla-contact-val"
                  />
                </li>
                <li className="carla-contact-item">
                  <span className="carla-contact-label">Ubicación</span>
                  <InlineEditable
                    value={fields?.location ?? ''}
                    onChange={(location) => updateBasics({ location })}
                    placeholder="Ciudad, País"
                    className="carla-contact-val"
                  />
                </li>
                <li className="carla-contact-item">
                  <span className="carla-contact-label">LinkedIn</span>
                  <InlineEditable
                    value={fields?.linkedin ?? ''}
                    onChange={(linkedin) => updateBasics({ linkedin })}
                    placeholder="linkedin.com/in/usuario"
                    className="carla-contact-val"
                  />
                </li>
                <li className="carla-contact-item">
                  <span className="carla-contact-label">Web</span>
                  <InlineEditable
                    value={fields?.website ?? ''}
                    onChange={(website) => updateBasics({ website })}
                    placeholder="sitio-web.com"
                    className="carla-contact-val"
                  />
                </li>
              </ul>
            </div>
          )}

          <div className="carla-sidebar-sections">
            {sidebarSections.map((s) => (
              <SectionDispatcher
                key={s.id}
                section={s}
                headerStyle="simple"
                skillsVariant="pills"
                educationVariant="compact"
                className="carla-sec carla-sidebar-sec"
              />
            ))}
          </div>
        </aside>

        {/* Columna derecha principal con pastillas de sección */}
        <main className="carla-main">
          {mainSections.map((s) => (
            <SectionDispatcher
              key={s.id}
              section={s}
              headerStyle="simple"
              experienceVariant="standard"
              educationVariant="standard"
              skillsVariant="pills"
              projectsVariant="standard"
              className="carla-sec carla-main-sec"
            />
          ))}
        </main>
      </div>
    </div>
  );
}
