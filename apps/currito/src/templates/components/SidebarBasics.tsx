import type { BasicsSection } from '../../types/resume';
import type { ThemeConfig } from '../../types/theme';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

export interface SidebarBasicsProps {
  basics?: BasicsSection;
  theme: ThemeConfig;
  className?: string;
  showPhoto?: boolean;
  hideName?: boolean;
  contactTitle?: string;
}

export function SidebarBasics({
  basics,
  theme,
  className = '',
  showPhoto = true,
  hideName = false,
  contactTitle = 'Contacto',
}: SidebarBasicsProps) {
  const { isEditable, updateBasics } = useResumeEditor();
  if (!basics) return null;
  const f = basics.fields;
  const photo = showPhoto ? f.photo : null;
  const name = f.name.trim();
  const label = f.label.trim();

  if (!isEditable) {
    const contactItems: {
      key: string;
      label: string;
      text: string;
      href?: string;
    }[] = [];

    if (f.email.trim()) {
      contactItems.push({
        key: 'email',
        label: 'Email',
        text: f.email.trim(),
        href: `mailto:${f.email.trim()}`,
      });
    }
    if (f.phone.trim()) {
      contactItems.push({
        key: 'phone',
        label: 'Teléfono',
        text: f.phone.trim(),
        href: `tel:${f.phone.replace(/[^\d+]/g, '')}`,
      });
    }
    if (f.location.trim()) {
      contactItems.push({
        key: 'loc',
        label: 'Ubicación',
        text: f.location.trim(),
      });
    }
    if (f.linkedin.trim()) {
      const raw = f.linkedin.trim();
      const href = raw.startsWith('http') ? raw : `https://${raw}`;
      contactItems.push({
        key: 'linkedin',
        label: 'LinkedIn',
        text: raw.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//i, 'in/'),
        href,
      });
    }
    if (f.website.trim()) {
      const raw = f.website.trim();
      const href = raw.startsWith('http') ? raw : `https://${raw}`;
      contactItems.push({
        key: 'web',
        label: 'Sitio Web',
        text: raw.replace(/^https?:\/\//i, ''),
        href,
      });
    }

    return (
      <div className={`sidebar-basics ${className}`.trim()}>
        {photo && (
          <div className="sidebar-photo-wrap">
            <img
              className="sidebar-photo"
              src={photo}
              alt={name ? `Fotografía de ${name}` : 'Foto de perfil'}
              loading="eager"
            />
          </div>
        )}
        {!hideName && (
          <div className="sidebar-info">
            {name && (
              <h1 className={`sidebar-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
                {name}
              </h1>
            )}
            {label && <p className="sidebar-label">{label}</p>}
          </div>
        )}

        {contactItems.length > 0 && (
          <section className="sidebar-section" aria-label={contactTitle}>
            <h2 className="sidebar-sec-title">{contactTitle}</h2>
            <ul className="sidebar-contact-list">
              {contactItems.map((item) => (
                <li key={item.key} className="sidebar-contact-item">
                  <span className="sidebar-item-label">{item.label}</span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="sidebar-link"
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="sidebar-item-val">{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }

  // Editable Mode
  return (
    <div className={`sidebar-basics ${className}`.trim()}>
      {photo && (
        <div className="sidebar-photo-wrap">
          <img
            className="sidebar-photo"
            src={photo}
            alt={name ? `Fotografía de ${name}` : 'Foto de perfil'}
            loading="eager"
          />
        </div>
      )}
      {!hideName && (
        <div className="sidebar-info">
          <InlineEditable
            as="h1"
            className={`sidebar-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}
            value={name}
            onChange={(newName) => updateBasics({ name: newName })}
            placeholder="Tu nombre completo"
          />
          <InlineEditable
            as="p"
            className="sidebar-label"
            value={label}
            onChange={(newLabel) => updateBasics({ label: newLabel })}
            placeholder="Título profesional"
          />
        </div>
      )}

      <section className="sidebar-section" aria-label={contactTitle}>
        <h2 className="sidebar-sec-title">{contactTitle}</h2>
        <ul className="sidebar-contact-list">
          <li className="sidebar-contact-item">
            <span className="sidebar-item-label">Email</span>
            <InlineEditable
              value={f.email}
              onChange={(email) => updateBasics({ email })}
              placeholder="email@ejemplo.com"
              className="sidebar-item-val"
            />
          </li>
          <li className="sidebar-contact-item">
            <span className="sidebar-item-label">Teléfono</span>
            <InlineEditable
              value={f.phone}
              onChange={(phone) => updateBasics({ phone })}
              placeholder="+54 11 1234-5678"
              className="sidebar-item-val"
            />
          </li>
          <li className="sidebar-contact-item">
            <span className="sidebar-item-label">Ubicación</span>
            <InlineEditable
              value={f.location}
              onChange={(location) => updateBasics({ location })}
              placeholder="Ciudad, País"
              className="sidebar-item-val"
            />
          </li>
          <li className="sidebar-contact-item">
            <span className="sidebar-item-label">LinkedIn</span>
            <InlineEditable
              value={f.linkedin}
              onChange={(linkedin) => updateBasics({ linkedin })}
              placeholder="linkedin.com/in/usuario"
              className="sidebar-item-val"
            />
          </li>
          <li className="sidebar-contact-item">
            <span className="sidebar-item-label">Sitio Web</span>
            <InlineEditable
              value={f.website}
              onChange={(website) => updateBasics({ website })}
              placeholder="sitio-web.com"
              className="sidebar-item-val"
            />
          </li>
        </ul>
      </section>
    </div>
  );
}
