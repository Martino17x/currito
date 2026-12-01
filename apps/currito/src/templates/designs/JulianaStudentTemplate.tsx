import { GlobeIcon, LinkedinIcon, MailIcon, MapPinIcon, PhoneIcon } from '../../components/ui/icons';
import type { Resume, Section } from '../../types/resume';
import { SectionDispatcher } from '../components/SectionDispatcher';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

const SIDEBAR_SECTION_TYPES = new Set(['summary', 'interests', 'custom']);

/**
 * Plantilla Juliana Student
 * Diseño editorial limpio para estudiantes, recién graduados y perfiles en carrera temprana.
 * Columna lateral gris suave (#f1f5f9) con foto vertical enmarcada, contacto con iconos y sobre mí.
 * Columna principal con tipografía bold (Plus Jakarta Sans), educación, idiomas, herramientas y voluntariado.
 */
export function JulianaStudentTemplate({ resume }: { resume: Resume }) {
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
    icon: typeof PhoneIcon;
    label: string;
    text: string;
    href?: string;
  }[] = [];

  if (fields) {
    if (fields.phone?.trim()) {
      contactItems.push({
        key: 'phone',
        icon: PhoneIcon,
        label: 'Teléfono',
        text: fields.phone.trim(),
        href: `tel:${fields.phone.replace(/[^\d+]/g, '')}`,
      });
    }
    if (fields.email?.trim()) {
      contactItems.push({
        key: 'email',
        icon: MailIcon,
        label: 'Email',
        text: fields.email.trim(),
        href: `mailto:${fields.email.trim()}`,
      });
    }
    if (fields.location?.trim()) {
      contactItems.push({
        key: 'loc',
        icon: MapPinIcon,
        label: 'Ubicación',
        text: fields.location.trim(),
      });
    }
    if (fields.website?.trim()) {
      const raw = fields.website.trim();
      const href = raw.startsWith('http') ? raw : `https://${raw}`;
      contactItems.push({
        key: 'web',
        icon: GlobeIcon,
        label: 'Web / Portfolio',
        text: raw.replace(/^https?:\/\//i, ''),
        href,
      });
    }
    if (fields.linkedin?.trim()) {
      const raw = fields.linkedin.trim();
      const href = raw.startsWith('http') ? raw : `https://${raw}`;
      contactItems.push({
        key: 'linkedin',
        icon: LinkedinIcon,
        label: 'LinkedIn',
        text: raw.replace(/^https?:\/\//i, '').replace(/^www\./i, ''),
        href,
      });
    }
  }

  return (
    <div className="tpl tpl-juliana-student">
      <div className="juliana-layout">
        {/* Columna Lateral Izquierda: Fondo Gris Suave / Slate 50 */}
        <aside className="juliana-sidebar">
          {photo && (
            <div className="juliana-photo-wrap">
              <img
                className="juliana-photo"
                src={photo}
                alt={name ? `Fotografía de ${name}` : 'Foto de perfil'}
                loading="eager"
              />
            </div>
          )}

          {/* Bloque de Contacto con Micro-Iconos Nítidos y Alineación Horizontal */}
          {(!isEditable && contactItems.length > 0) && (
            <section className="juliana-side-sec juliana-contact-sec" aria-label="Información de contacto">
              <h2 className="juliana-side-title">Contacto</h2>
              <ul className="juliana-contact-list">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.key} className="juliana-contact-item">
                      <Icon size={14} className="juliana-contact-icon w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <div className="juliana-contact-text">
                        <span className="juliana-contact-label">{item.label}</span>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="juliana-contact-val juliana-contact-link"
                            target="_blank"
                            rel="noreferrer"
                          >
                            {item.text}
                          </a>
                        ) : (
                          <span className="juliana-contact-val">{item.text}</span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {isEditable && (
            <section className="juliana-side-sec juliana-contact-sec" aria-label="Información de contacto">
              <h2 className="juliana-side-title">Contacto</h2>
              <ul className="juliana-contact-list">
                <li className="juliana-contact-item">
                  <PhoneIcon size={14} className="juliana-contact-icon w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <div className="juliana-contact-text">
                    <span className="juliana-contact-label">Teléfono</span>
                    <InlineEditable
                      value={fields?.phone ?? ''}
                      onChange={(phone) => updateBasics({ phone })}
                      placeholder="+54 11 1234-5678"
                      className="juliana-contact-val"
                    />
                  </div>
                </li>
                <li className="juliana-contact-item">
                  <MailIcon size={14} className="juliana-contact-icon w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <div className="juliana-contact-text">
                    <span className="juliana-contact-label">Email</span>
                    <InlineEditable
                      value={fields?.email ?? ''}
                      onChange={(email) => updateBasics({ email })}
                      placeholder="email@ejemplo.com"
                      className="juliana-contact-val"
                    />
                  </div>
                </li>
                <li className="juliana-contact-item">
                  <MapPinIcon size={14} className="juliana-contact-icon w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <div className="juliana-contact-text">
                    <span className="juliana-contact-label">Ubicación</span>
                    <InlineEditable
                      value={fields?.location ?? ''}
                      onChange={(location) => updateBasics({ location })}
                      placeholder="Ciudad, País"
                      className="juliana-contact-val"
                    />
                  </div>
                </li>
                <li className="juliana-contact-item">
                  <GlobeIcon size={14} className="juliana-contact-icon w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <div className="juliana-contact-text">
                    <span className="juliana-contact-label">Web / Portfolio</span>
                    <InlineEditable
                      value={fields?.website ?? ''}
                      onChange={(website) => updateBasics({ website })}
                      placeholder="portfolio.dev"
                      className="juliana-contact-val"
                    />
                  </div>
                </li>
                <li className="juliana-contact-item">
                  <LinkedinIcon size={14} className="juliana-contact-icon w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <div className="juliana-contact-text">
                    <span className="juliana-contact-label">LinkedIn</span>
                    <InlineEditable
                      value={fields?.linkedin ?? ''}
                      onChange={(linkedin) => updateBasics({ linkedin })}
                      placeholder="linkedin.com/in/usuario"
                      className="juliana-contact-val"
                    />
                  </div>
                </li>
              </ul>
            </section>
          )}

          {/* Secciones asignadas al Sidebar (Sobre mí / Resumen, Intereses, Custom) */}
          {sidebarSections.map((sec) => (
            <div key={sec.id} className="juliana-side-sec">
              <SectionDispatcher
                section={sec}
                headerStyle="simple"
                skillsVariant="pills"
              />
            </div>
          ))}
        </aside>

        {/* Columna Principal Derecha: Títulos limpios, Educación, Idiomas, Herramientas y Voluntariado */}
        <main className="juliana-main">
          <header className="juliana-header">
            {isEditable ? (
              <>
                <InlineEditable
                  as="h1"
                  className={`juliana-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}
                  value={name}
                  onChange={(newName) => updateBasics({ name: newName })}
                  placeholder="JULIANA SILVA"
                />
                <InlineEditable
                  as="p"
                  className="juliana-label"
                  value={label}
                  onChange={(newLabel) => updateBasics({ label: newLabel })}
                  placeholder="Estudiante"
                />
              </>
            ) : (
              <>
                <h1 className={`juliana-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
                  {name || 'JULIANA SILVA'}
                </h1>
                {label && <p className="juliana-label">{label}</p>}
              </>
            )}
            <div className="juliana-header-line" aria-hidden="true" />
          </header>

          {/* Secciones de Contenido Principal: Educación, Idioma, Herramientas, Voluntariado */}
          <div className="juliana-main-content">
            {mainSections.map((sec) => (
              <div key={sec.id} className="juliana-main-sec">
                <SectionDispatcher
                  section={sec}
                  headerStyle="accent-bar"
                  skillsVariant="pills"
                  experienceVariant="standard"
                  educationVariant="standard"
                />
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
