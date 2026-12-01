import type { LanguageItem } from '../../types/resume';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

export interface LanguageListProps {
  items: LanguageItem[];
  sectionId?: string;
  variant?: 'standard' | 'pill' | 'compact' | 'sidebar';
  className?: string;
}

export function LanguageList({
  items,
  sectionId,
  variant = 'standard',
  className = '',
}: LanguageListProps) {
  const { isEditable, updateSectionItem } = useResumeEditor();
  const validItems = isEditable
    ? items
    : items.filter((i) => i.language.trim() || i.level.trim());

  if (!validItems.length) return null;

  if (!isEditable || !sectionId) {
    return (
      <ul className={`lang-list lang-list--${variant} ${className}`.trim()}>
        {validItems.map((item) => (
          <li className="lang-row" key={item.id}>
            <span className="lang-name">{item.language}</span>
            {item.level && <span className="lang-level entry-sub">{item.level}</span>}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={`lang-list lang-list--${variant} ${className}`.trim()}>
      {validItems.map((item) => (
        <li className="lang-row" key={item.id}>
          <InlineEditable
            as="span"
            className="lang-name"
            value={item.language}
            onChange={(language) => updateSectionItem(sectionId, item.id, { language })}
            placeholder="Idioma"
          />
          <span className="entry-sep"> · </span>
          <InlineEditable
            as="span"
            className="lang-level entry-sub"
            value={item.level}
            onChange={(level) => updateSectionItem(sectionId, item.id, { level })}
            placeholder="Nivel (ej: Bilingüe, C1)"
          />
        </li>
      ))}
    </ul>
  );
}
