import type { CSSProperties } from 'react';
import { getFontCss } from '../../lib/fonts';
import type { Resume, Section, SectionType } from '../../types/resume';
import { CanvasBlock, CONTACT_BLOCK_ID, PHOTO_BLOCK_ID } from '../preview/CanvasContext';
import { SectionView } from './SectionView';

const DEFAULT_SIDEBAR_TYPES = new Set<SectionType>([
  'skills',
  'languages',
  'certificates',
  'interests',
]);

const SPLIT_STRIP_SIDEBAR_TYPES = new Set<SectionType>([
  'education',
  'certificates',
  'languages',
  'skills',
]);

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.45;
}

function normalizeLayoutClass(raw?: string): 'layout-sidebar-left' | 'layout-sidebar-right' | 'layout-single-column' {
  if (raw === 'layout-sidebar-right' || raw === 'sidebar-right') return 'layout-sidebar-right';
  if (
    raw === 'layout-single-column' ||
    raw === 'header-banner' ||
    raw === 'minimal-ats'
  ) {
    return 'layout-single-column';
  }
  return 'layout-sidebar-left';
}

export function TemplateCatalog({ resume }: { resume: Resume }) {
  const { theme } = resume;
  const rawLayout = theme.layoutClass ?? 'layout-sidebar-left';
  const layoutClass = normalizeLayoutClass(rawLayout);
  const headerVariant = theme.headerVariant ?? 'default';
  const isSplitStrip = headerVariant === 'split-strip';
  const primary = theme.primaryColor ?? theme.accentColor ?? '#1E293B';
  const accent = theme.accentColor ?? '#3B82F6';
  const bgSidebar = theme.bgSidebar ?? '#F8FAFC';
  const mainBg = theme.mainBg ?? '#FFFFFF';
  const mainText = theme.mainText ?? '#1F2937';
  const mutedText = theme.mutedText ?? '#4B5563';
  const badgeBg = theme.badgeBg ?? 'rgba(59, 130, 246, 0.12)';
  const badgeText = theme.badgeText ?? primary;
  const photoStyle = theme.photoStyle ?? 'circle';
  const fontBody = theme.fontBodyCss ?? getFontCss(theme.fontFamily);
  const fontHeading = theme.headingFontFamily
    ? getFontCss(theme.headingFontFamily)
    : theme.fontHeadingCss ?? fontBody;
  const darkSidebar = isDarkHex(bgSidebar);
  const sidebarText = theme.sidebarText ?? (darkSidebar ? '#F8FAFC' : '#1F2937');
  const headerStyle = theme.headerStyle ?? 'underline';

  const visible = resume.sections.filter((s) => s.visible);
  const basics = visible.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const summary = visible.find((s): s is Extract<Section, { type: 'summary' }> => s.type === 'summary');
  const rest = visible.filter((s) => s.type !== 'basics' && s.type !== 'summary');

  const sidebarSet = isSplitStrip ? SPLIT_STRIP_SIDEBAR_TYPES : DEFAULT_SIDEBAR_TYPES;
  const sideSections = rest.filter((s) => sidebarSet.has(s.type));
  const mainSections = rest.filter((s) => !sidebarSet.has(s.type));

  const cssVars = {
    '--primary': primary,
    '--accent': accent,
    '--bg-sidebar': bgSidebar,
    '--main-bg': mainBg,
    '--main-text': mainText,
    '--muted-text': mutedText,
    '--badge-bg': badgeBg,
    '--badge-text': badgeText,
    '--font-heading': fontHeading,
    '--font-body': fontBody,
    '--sidebar-ink': sidebarText,
    '--sidebar-muted': darkSidebar ? 'rgba(248, 250, 252, 0.82)' : mutedText,
  } as CSSProperties;

  const contactItems = [
    basics?.fields.email ? { icon: '✉', val: basics.fields.email } : null,
    basics?.fields.phone ? { icon: '☎', val: basics.fields.phone } : null,
    basics?.fields.linkedin ? { icon: '👤', val: basics.fields.linkedin } : null,
    basics?.fields.location ? { icon: '📍', val: basics.fields.location } : null,
    basics?.fields.website ? { icon: '🌐', val: basics.fields.website } : null,
  ].filter((x): x is { icon: string; val: string } => Boolean(x && x.val.trim()));

  const contactBlock = (
    <CanvasBlock
      blockId={CONTACT_BLOCK_ID}
      label="Contacto"
      editSectionId={basics?.id}
      className={`tpl-catalog__contact-block ${isSplitStrip ? 'tpl-catalog__contact-block--bottom' : ''}`}
    >
      <h2 className={`tpl-catalog__h2 sec-title--${headerStyle === 'accent-bar' ? 'bar' : headerStyle}`}>
        Contacto
      </h2>
      {isSplitStrip ? (
        <div className="tpl-catalog__contact-list">
          {contactItems.map((c, idx) => (
            <p className="tpl-catalog__contact-row" key={idx}>
              <span className="tpl-catalog__contact-ico" aria-hidden="true">{c.icon}</span>
              <span>{c.val}</span>
            </p>
          ))}
        </div>
      ) : (
        <p className="tpl-catalog__contact-line">
          {contactItems.map((c) => c.val).join(' · ')}
        </p>
      )}
    </CanvasBlock>
  );

  return (
    <div
      className={`tpl tpl-catalog ${layoutClass} tpl-catalog--${rawLayout} tpl-variant--${headerVariant} ${darkSidebar ? 'tpl-catalog--dark-side' : ''}`}
      style={cssVars}
    >
      <aside className="tpl-catalog__sidebar">
        {basics?.fields.photo && (
          <CanvasBlock
            blockId={PHOTO_BLOCK_ID}
            label="Foto de perfil"
            editSectionId={basics.id}
            className="tpl-catalog__photo-slot"
          >
            <img
              className={`tpl-catalog__avatar tpl-catalog__avatar--${photoStyle}`}
              src={basics.fields.photo}
              alt=""
            />
          </CanvasBlock>
        )}

        <div className="tpl-catalog__sidebar-body">
          {layoutClass === 'layout-single-column' && (
            <CanvasBlock
              blockId={basics?.id}
              label="Datos personales"
              editSectionId={basics?.id}
              className="tpl-catalog__single-title"
            >
              <h1 className={theme.nameUppercase ? 'doc-name--upper' : ''}>{basics?.fields.name}</h1>
              {basics?.fields.label && <div className="tpl-catalog__role">{basics.fields.label}</div>}
            </CanvasBlock>
          )}

          {!isSplitStrip && contactBlock}

          {layoutClass !== 'layout-single-column' &&
            sideSections.map((s) => (
              <SectionView key={s.id} section={s} headerStyle={headerStyle} />
            ))}

          {isSplitStrip && contactBlock}
        </div>
      </aside>

      <main className="tpl-catalog__main">
        {layoutClass !== 'layout-single-column' && (
          <CanvasBlock
            as="header"
            blockId={basics?.id}
            label="Datos personales"
            editSectionId={basics?.id}
            className="tpl-catalog__head"
          >
            <h1 className={theme.nameUppercase ? 'doc-name--upper' : ''}>{basics?.fields.name}</h1>
            {basics?.fields.label && <div className="tpl-catalog__role">{basics.fields.label}</div>}
            {isSplitStrip && summary?.text.trim() && (
              <p className="tpl-catalog__hero-summary">{summary.text}</p>
            )}
          </CanvasBlock>
        )}

        {!isSplitStrip && summary && <SectionView section={summary} headerStyle={headerStyle} />}

        <div className="tpl-body" data-cols={theme.columns}>
          {(layoutClass === 'layout-single-column' ? rest : mainSections).map((s) => (
            <SectionView key={s.id} section={s} headerStyle={headerStyle} />
          ))}
        </div>
      </main>
    </div>
  );
}
