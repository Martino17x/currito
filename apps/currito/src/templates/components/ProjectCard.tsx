import type { ProjectItem } from '../../types/resume';
import { formatRange } from '../../lib/dates';
import { ExternalLink } from 'lucide-react';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

export interface ProjectCardProps {
  item: ProjectItem;
  sectionId?: string;
  className?: string;
  variant?: 'standard' | 'card' | 'tech' | 'compact';
}

export function ProjectCard({
  item,
  sectionId,
  className = '',
  variant = 'standard',
}: ProjectCardProps) {
  const { isEditable, updateSectionItem } = useResumeEditor();
  const dateStr = formatRange(item.start ?? null, item.end ?? null, Boolean(item.current));
  const cleanUrl = item.url ? item.url.trim() : '';
  const displayUrl = cleanUrl
    .replace(/^https?:\/\/(www\.)?/i, '')
    .replace(/\/$/, '');

  if (!isEditable || !sectionId) {
    const highlights = item.highlights.map((h) => h.trim()).filter(Boolean);
    return (
      <article className={`entry entry-project entry--${variant} ${className}`.trim()}>
        <div className="entry-head">
          <div className="entry-main">
            <div className="project-title-row">
              <h3 className="entry-title">{item.name}</h3>
              {cleanUrl && (
                <a
                  className="entry-link project-link"
                  href={cleanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visitar proyecto ${item.name} (${cleanUrl})`}
                >
                  <span className="project-url-text">{displayUrl}</span>
                  <ExternalLink className="project-ext-icon" size={12} aria-hidden="true" />
                </a>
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
    <article className={`entry entry-project entry--${variant} ${className}`.trim()}>
      <div className="entry-head">
        <div className="entry-main">
          <div className="project-title-row">
            <InlineEditable
              as="h3"
              className="entry-title"
              value={item.name}
              onChange={(name) => updateSectionItem(sectionId, item.id, { name })}
              placeholder="Nombre del proyecto"
            />
            <InlineEditable
              as="span"
              className="entry-link project-link"
              value={item.url ?? ''}
              onChange={(url) => updateSectionItem(sectionId, item.id, { url })}
              placeholder="url-del-proyecto.com"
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
          placeholder="Descripción concisa del proyecto y tecnología aplicada..."
        />
      )}

      <ul className="bullets">
        {item.highlights.map((bullet, idx) => (
          <li key={idx}>
            <InlineEditable
              value={bullet}
              onChange={(val) => handleUpdateBullet(idx, val)}
              placeholder="Logro o impacto del proyecto"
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
              placeholder="Agregar bullet o métrica..."
              onEnter={() => handleAddBulletAfter(0)}
            />
          </li>
        )}
      </ul>
    </article>
  );
}

export function ProjectsList({
  items,
  sectionId,
  variant = 'standard',
  className = '',
}: {
  items: ProjectItem[];
  sectionId?: string;
  variant?: 'standard' | 'card' | 'tech' | 'compact';
  className?: string;
}) {
  const { isEditable } = useResumeEditor();
  const validItems = isEditable
    ? items
    : items.filter(
        (i) => i.name.trim() || i.summary.trim() || i.highlights.length > 0,
      );

  if (!validItems.length) return null;

  return (
    <div className={`projects-list projects-list--${variant} ${className}`.trim()}>
      {validItems.map((item) => (
        <ProjectCard key={item.id} item={item} sectionId={sectionId} variant={variant} />
      ))}
    </div>
  );
}
