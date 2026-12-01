import type { EducationItem as EducationItemType } from '../../types/resume';
import { formatRange } from '../../lib/dates';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

export interface EducationItemProps {
  item: EducationItemType;
  sectionId?: string;
  className?: string;
  variant?: 'standard' | 'compact' | 'editorial';
}

export function EducationItemView({
  item,
  sectionId,
  className = '',
  variant = 'standard',
}: EducationItemProps) {
  const { isEditable, updateSectionItem } = useResumeEditor();
  const dateStr = formatRange(item.start ?? null, item.end ?? null, Boolean(item.current));

  if (!isEditable || !sectionId) {
    return (
      <article className={`entry entry-education entry--${variant} ${className}`.trim()}>
        <div className="entry-head">
          <div className="entry-main">
            <h3 className="entry-title">{item.degree}</h3>
            <div className="entry-sub">
              <span className="entry-institution">{item.institution}</span>
              {item.location && (
                <>
                  <span className="entry-sep" aria-hidden="true"> · </span>
                  <span className="entry-location">{item.location}</span>
                </>
              )}
            </div>
          </div>
          {dateStr && (
            <span className="date-range tabular-nums" aria-label={`Período: ${dateStr}`}>
              {dateStr}
            </span>
          )}
        </div>
        {item.description && <p className="text-value entry-description">{item.description}</p>}
      </article>
    );
  }

  return (
    <article className={`entry entry-education entry--${variant} ${className}`.trim()}>
      <div className="entry-head">
        <div className="entry-main">
          <InlineEditable
            as="h3"
            className="entry-title"
            value={item.degree}
            onChange={(degree) => updateSectionItem(sectionId, item.id, { degree })}
            placeholder="Título universitario / Certificado"
          />
          <div className="entry-sub">
            <InlineEditable
              as="span"
              className="entry-institution"
              value={item.institution}
              onChange={(institution) => updateSectionItem(sectionId, item.id, { institution })}
              placeholder="Institución / Universidad"
            />
            <span className="entry-sep" aria-hidden="true"> · </span>
            <InlineEditable
              as="span"
              className="entry-location"
              value={item.location ?? ''}
              onChange={(location) => updateSectionItem(sectionId, item.id, { location })}
              placeholder="Ubicación"
            />
          </div>
        </div>
        {dateStr && (
          <span className="date-range tabular-nums" aria-label={`Período: ${dateStr}`}>
            {dateStr}
          </span>
        )}
      </div>
      {(item.description || isEditable) && (
        <InlineEditable
          multiline
          as="p"
          className="text-value entry-description"
          value={item.description}
          onChange={(description) => updateSectionItem(sectionId, item.id, { description })}
          placeholder="Detalles sobre especialización, honores o materias..."
        />
      )}
    </article>
  );
}

export function EducationList({
  items,
  sectionId,
  variant = 'standard',
  className = '',
}: {
  items: EducationItemType[];
  sectionId?: string;
  variant?: 'standard' | 'compact' | 'editorial';
  className?: string;
}) {
  const { isEditable } = useResumeEditor();
  const validItems = isEditable
    ? items
    : items.filter((i) => i.degree.trim() || i.institution.trim() || i.description.trim());

  if (!validItems.length) return null;

  return (
    <div className={`education-list education-list--${variant} ${className}`.trim()}>
      {validItems.map((item) => (
        <EducationItemView key={item.id} item={item} sectionId={sectionId} variant={variant} />
      ))}
    </div>
  );
}
