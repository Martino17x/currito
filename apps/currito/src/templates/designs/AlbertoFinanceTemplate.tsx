import { GlobeIcon, LinkedinIcon, MailIcon, MapPinIcon, PhoneIcon } from '../../components/ui/icons';
import type { Resume, Section } from '../../types/resume';
import { SectionDispatcher } from '../components/SectionDispatcher';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

const SIDEBAR_SECTION_TYPES = new Set(['languages', 'custom', 'certificates', 'interests']);

/**
 * Plantilla Alberto Finance
 * Diseño ejecutivo de alta fidelidad para directores financieros, consultores tributarios y analistas.
 * Header superior full-width en Deep Navy (#1e3a5f / #1e293b) con foto formal enmarcada y tipografía elegante.
 * Columna izquierda gris suave para contacto, información complementaria e idiomas.
 * Columna derecha para perfil profesional, experiencia laboral, formación y herramientas con barras horizontales.
 */
export function AlbertoFinanceTemplate({ resume }: { resume: Resume }) {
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
        label: 'Web corporativa',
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
    <div className="tpl tpl-alberto-finance">
      {/* Header Superior Deep Navy a sangre */}
      <header className="alberto-header">
        <div className="alberto-header-inner">
          {photo && (
            <div className="alberto-photo-wrap">
              <img
                className="alberto-photo"
                src={photo}
                alt={name ? `Fotografía de ${name}` : 'Foto de perfil'}
                loading="eager"
              />
            </div>
          )}

          <div className="alberto-header-info">
            {isEditable ? (
              <>
                <InlineEditable
                  as="h1"
                  className={`alberto-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}
                  value={name}
                  onChange={(newName) => updateBasics({ name: newName })}
                  placeholder="ALBERTO NAVARRO"
                />
                <InlineEditable
                  as="p"
                  className="alberto-label"
                  value={label}
                  onChange={(newLabel) => updateBasics({ label: newLabel })}
                  placeholder="ASESOR FINANCIERO"
                />
              </>
            ) : (
              <>
                <h1 className={`alberto-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
                  {name || 'ALBERTO NAVARRO'}
                </h1>
                {label && <p className="alberto-label">{label}</p>}
              </>
            )}
          </div>
        </div>
      </header>

      {/* Cuerpo en 2 Columnas Asimétricas */}
      <div className="alberto-body-layout">
        {/* Columna Izquierda: Contacto con Iconos, Información adicional (custom) e Idiomas */}
        <aside className="alberto-sidebar">
          {/* Bloque de Contacto en la Columna Izquierda con Micro-Iconos y Alineación Horizontal */}
          {(!isEditable && contactItems.length > 0) && (
            <section className="alberto-side-sec alberto-contact-sec" aria-label="Información de contacto">
              <h2 className="alberto-side-title">Contacto</h2>
              <ul className="alberto-contact-list">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.key} className="alberto-contact-item">
                      <Icon size={14} className="alberto-contact-icon w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <div className="alberto-contact-text">
                        <span className="alberto-contact-label">{item.label}</span>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="alberto-contact-val alberto-contact-link"
                            target="_blank"
                            rel="noreferrer"
                          >
                            {item.text}
                          </a>
                        ) : (
                          <span className="alberto-contact-val">{item.text}</span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {isEditable && (
            <section className="alberto-side-sec alberto-contact-sec" aria-label="Información de contacto">
              <h2 className="alberto-side-title">Contacto</h2>
              <ul className="alberto-contact-list">
                <li className="alberto-contact-item">
                  <PhoneIcon size={14} className="alberto-contact-icon w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <div className="alberto-contact-text">
                    <span className="alberto-contact-label">Teléfono</span>
                    <InlineEditable
                      value={fields?.phone ?? ''}
                      onChange={(phone) => updateBasics({ phone })}
                      placeholder="+54 11 1234-5678"
                      className="alberto-contact-val"
                    />
                  </div>
                </li>
                <li className="alberto-contact-item">
                  <MailIcon size={14} className="alberto-contact-icon w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <div className="alberto-contact-text">
                    <span className="alberto-contact-label">Email</span>
                    <InlineEditable
                      value={fields?.email ?? ''}
                      onChange={(email) => updateBasics({ email })}
                      placeholder="email@ejemplo.com"
                      className="alberto-contact-val"
                    />
                  </div>
                </li>
                <li className="alberto-contact-item">
                  <MapPinIcon size={14} className="alberto-contact-icon w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <div className="alberto-contact-text">
                    <span className="alberto-contact-label">Ubicación</span>
                    <InlineEditable
                      value={fields?.location ?? ''}
                      onChange={(location) => updateBasics({ location })}
                      placeholder="Ciudad, País"
                      className="alberto-contact-val"
                    />
                  </div>
                </li>
                <li className="alberto-contact-item">
                  <GlobeIcon size={14} className="alberto-contact-icon w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <div className="alberto-contact-text">
                    <span className="alberto-contact-label">Web corporativa</span>
                    <InlineEditable
                      value={fields?.website ?? ''}
                      onChange={(website) => updateBasics({ website })}
                      placeholder="empresa.com"
                      className="alberto-contact-val"
                    />
                  </div>
                </li>
                <li className="alberto-contact-item">
                  <LinkedinIcon size={14} className="alberto-contact-icon w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <div className="alberto-contact-text">
                    <span className="alberto-contact-label">LinkedIn</span>
                    <InlineEditable
                      value={fields?.linkedin ?? ''}
                      onChange={(linkedin) => updateBasics({ linkedin })}
                      placeholder="linkedin.com/in/usuario"
                      className="alberto-contact-val"
                    />
                  </div>
                </li>
              </ul>
            </section>
          )}

          {/* Secciones asignadas al Sidebar: Información (custom), Idiomas, Certificados */}
          {sidebarSections.map((sec) => (
            <div key={sec.id} className="alberto-side-sec">
              <SectionDispatcher
                section={sec}
                headerStyle="simple"
                skillsVariant="tags"
              />
            </div>
          ))}
        </aside>

        {/* Columna Derecha Principal: Mi Perfil, Experiencia Laboral, Formación y Herramientas */}
        <main className="alberto-main">
          {mainSections.map((sec) => (
            <div key={sec.id} className="alberto-main-sec">
              <SectionDispatcher
                section={sec}
                headerStyle="accent-bar"
                skillsVariant="bars"
                experienceVariant="standard"
                educationVariant="standard"
              />
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}
