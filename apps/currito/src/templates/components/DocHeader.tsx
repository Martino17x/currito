import type { BasicsSection } from '../../types/resume';
import type { ThemeConfig } from '../../types/theme';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

export interface DocHeaderProps {
  basics?: BasicsSection;
  theme: ThemeConfig;
  className?: string;
  variant?: 'default' | 'centered' | 'compact' | 'tech' | 'editorial';
}

export function ContactLine({
  basics,
  theme,
  className = '',
}: {
  basics?: BasicsSection;
  theme: ThemeConfig;
  className?: string;
}) {
  const { isEditable, updateBasics } = useResumeEditor();
  if (!basics) return null;
  const f = basics.fields;

  if (!isEditable) {
    const parts: { key: string; label: string; text: string; href?: string }[] = [];

    if (f.location.trim()) {
      parts.push({
        key: 'loc',
        label: 'Ubicación',
        text: f.location.trim(),
      });
    }
    if (f.email.trim()) {
      parts.push({
        key: 'email',
        label: 'Email',
        text: f.email.trim(),
        href: `mailto:${f.email.trim()}`,
      });
    }
    if (f.phone.trim()) {
      parts.push({
        key: 'phone',
        label: 'Tel',
        text: f.phone.trim(),
        href: `tel:${f.phone.replace(/[^\d+]/g, '')}`,
      });
    }
    if (f.linkedin.trim()) {
      const raw = f.linkedin.trim();
      const href = raw.startsWith('http') ? raw : `https://${raw}`;
      parts.push({
        key: 'linkedin',
        label: 'LinkedIn',
        text: raw.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//i, 'in/'),
        href,
      });
    }
    if (f.website.trim()) {
      const raw = f.website.trim();
      const href = raw.startsWith('http') ? raw : `https://${raw}`;
      parts.push({
        key: 'web',
        label: 'Web',
        text: raw.replace(/^https?:\/\//i, ''),
        href,
      });
    }

    if (!parts.length) return null;

    return (
      <div className={`contact-line ${className}`.trim()} role="group" aria-label="Información de contacto">
        {parts.map((p, idx) => (
          <span key={p.key} className="contact-item">
            {idx > 0 && <span className="contact-sep" aria-hidden="true"> · </span>}
            {theme.contactLabels && <span className="contact-label">{p.label}: </span>}
            {p.href ? (
              <a
                href={p.href}
                className="contact-link"
                target={p.href.startsWith('http') ? '_blank' : undefined}
                rel={p.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                {p.text}
              </a>
            ) : (
              <span className="contact-text">{p.text}</span>
            )}
          </span>
        ))}
      </div>
    );
  }

  // Interactive editing mode for ContactLine
  return (
    <div className={`contact-line ${className}`.trim()} role="group" aria-label="Información de contacto">
      {(f.location.trim() || isEditable) && (
        <span className="contact-item">
          {theme.contactLabels && <span className="contact-label">Ubicación: </span>}
          <InlineEditable
            value={f.location}
            onChange={(location) => updateBasics({ location })}
            placeholder="Ciudad, País"
            className="contact-text"
          />
        </span>
      )}

      {(f.email.trim() || isEditable) && (
        <span className="contact-item">
          <span className="contact-sep" aria-hidden="true"> · </span>
          {theme.contactLabels && <span className="contact-label">Email: </span>}
          <InlineEditable
            value={f.email}
            onChange={(email) => updateBasics({ email })}
            placeholder="email@ejemplo.com"
            className="contact-link"
          />
        </span>
      )}

      {(f.phone.trim() || isEditable) && (
        <span className="contact-item">
          <span className="contact-sep" aria-hidden="true"> · </span>
          {theme.contactLabels && <span className="contact-label">Tel: </span>}
          <InlineEditable
            value={f.phone}
            onChange={(phone) => updateBasics({ phone })}
            placeholder="+54 11 1234-5678"
            className="contact-link"
          />
        </span>
      )}

      {(f.linkedin.trim() || isEditable) && (
        <span className="contact-item">
          <span className="contact-sep" aria-hidden="true"> · </span>
          {theme.contactLabels && <span className="contact-label">LinkedIn: </span>}
          <InlineEditable
            value={f.linkedin}
            onChange={(linkedin) => updateBasics({ linkedin })}
            placeholder="linkedin.com/in/usuario"
            className="contact-link"
          />
        </span>
      )}

      {(f.website.trim() || isEditable) && (
        <span className="contact-item">
          <span className="contact-sep" aria-hidden="true"> · </span>
          {theme.contactLabels && <span className="contact-label">Web: </span>}
          <InlineEditable
            value={f.website}
            onChange={(website) => updateBasics({ website })}
            placeholder="sitio-web.com"
            className="contact-link"
          />
        </span>
      )}
    </div>
  );
}

export function DocHeader({
  basics,
  theme,
  className = '',
  variant = 'default',
}: DocHeaderProps) {
  const { isEditable, updateBasics } = useResumeEditor();
  const fields = basics?.fields;
  const name = fields?.name ?? '';
  const label = fields?.label ?? '';
  const photo = fields?.photo ?? null;

  return (
    <header className={`doc-header doc-header--${variant} ${className}`.trim()}>
      <div className="doc-header-grid">
        <div className="doc-header-main">
          {isEditable ? (
            <>
              <InlineEditable
                as="h1"
                className={`doc-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}
                value={name}
                onChange={(newName) => updateBasics({ name: newName })}
                placeholder="Tu nombre completo"
              />
              <InlineEditable
                as="p"
                className="doc-label"
                value={label}
                onChange={(newLabel) => updateBasics({ label: newLabel })}
                placeholder="Título profesional (ej: Senior Product Designer)"
              />
            </>
          ) : (
            <>
              {name && (
                <h1 className={`doc-name ${theme.nameUppercase ? 'doc-name--upper' : ''}`}>
                  {name}
                </h1>
              )}
              {label && <p className="doc-label">{label}</p>}
            </>
          )}
          <ContactLine basics={basics} theme={theme} />
        </div>
        {photo && (
          <img
            className="doc-photo"
            src={photo}
            alt={name ? `Fotografía de ${name}` : 'Foto de perfil'}
            loading="eager"
          />
        )}
      </div>
    </header>
  );
}
