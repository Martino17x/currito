import type { WorkItem } from '../../types/resume';
import { formatRange } from '../../lib/dates';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

export interface ExperienceItemProps {
  item: WorkItem;
  sectionId?: string;
  className?: string;
  variant?: 'standard' | 'compact' | 'tech' | 'editorial';
}

export function ExperienceItemView({
  item,
  sectionId,
  className = '',
  variant = 'standard',
}: ExperienceItemProps) {
  const { isEditable, updateSectionItem } = useResumeEditor();
  const dateStr = formatRange(item.start ?? null, item.end ?? null, Boolean(item.current));

  if (!isEditable || !sectionId) {
    const highlights = item.highlights.map((h) => h.trim()).filter(Boolean);
    return (
      <article className={`entry entry-work entry--${variant} ${className}`.trim()}>
        <div className="entry-head">
          <div className="entry-main">
            <h3 className="entry-title">{item.position}</h3>
            <div className="entry-sub">
              <span className="entry-company">{item.company}</span>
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

        {item.summary && <p className="text-value entry-summary">{item.summary}</p>}

        {highlights.length > 0 && (
          <ul className="bullets">
            {highlights.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
        )}
      </article>
    );
  }

  const handleUpdateBullet = (idx: number, text: string) => {
    const next = [...item.highlights];
    next[idx] = text;
    updateSectionItem(sectionId, item.id, { highlights: next });
  };

  const handleAddBulletAfter = (idx: number) => {
    const next = [...item.highlights];
    next.splice(idx + 1, 0, '');
    updateSectionItem(sectionId, item.id, { highlights: next });
  };

  const handleDeleteBullet = (idx: number) => {
    const next = item.highlights.filter((_, i) => i !== idx);
    updateSectionItem(sectionId, item.id, { highlights: next });
  };

  return (
    <article className={`entry entry-work entry--${variant} ${className}`.trim()}>
      <div className="entry-head">
        <div className="entry-main">
          <InlineEditable
            as="h3"
            className="entry-title"
            value={item.position}
            onChange={(position) => updateSectionItem(sectionId, item.id, { position })}
            placeholder="Puesto / Cargo"
          />
          <div className="entry-sub">
            <InlineEditable
              as="span"
              className="entry-company"
              value={item.company}
              onChange={(company) => updateSectionItem(sectionId, item.id, { company })}
              placeholder="Nombre de la empresa"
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

      {(item.summary || isEditable) && (
        <InlineEditable
          multiline
          as="p"
          className="text-value entry-summary"
          value={item.summary}
          onChange={(summary) => updateSectionItem(sectionId, item.id, { summary })}
          placeholder="Descripción del rol y responsabilidades principales..."
        />
      )}

      <ul className="bullets">
        {item.highlights.map((bullet, idx) => (
          <li key={idx}>
            <InlineEditable
              value={bullet}
              onChange={(val) => handleUpdateBullet(idx, val)}
              placeholder="Logro destacado (bullet point)"
              onEnter={() => handleAddBulletAfter(idx)}
              onBackspaceEmpty={() => handleDeleteBullet(idx)}
            />
          </li>
        ))}
        {item.highlights.length === 0 && isEditable && (
          <li>
            <InlineEditable
              value=""
              onChange={(val) => handleUpdateBullet(0, val)}
              placeholder="Agregar logro o bullet..."
              onEnter={() => handleAddBulletAfter(0)}
            />
          </li>
        )}
      </ul>
    </article>
  );
}

export interface ExperienceTimelineProps {
  items: WorkItem[];
  sectionId?: string;
  variant?: 'standard' | 'compact' | 'tech' | 'editorial';
  className?: string;
}

export function ExperienceTimeline({
  items,
  sectionId,
  variant = 'standard',
  className = '',
}: ExperienceTimelineProps) {
  const { isEditable } = useResumeEditor();

  const validItems = isEditable
    ? items
    : items.filter(
        (i) => i.position.trim() || i.company.trim() || i.summary.trim() || i.highlights.length > 0,
      );

  if (!validItems.length) return null;

  return (
    <div className={`experience-timeline experience-timeline--${variant} ${className}`.trim()}>
      {validItems.map((item) => (
        <ExperienceItemView key={item.id} item={item} sectionId={sectionId} variant={variant} />
      ))}
    </div>
  );
}
