import type { SkillGroup } from '../../types/resume';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

export interface SkillBadgesProps {
  groups: SkillGroup[];
  sectionId?: string;
  variant?: 'pills' | 'inline' | 'tags' | 'compact' | 'bars';
  className?: string;
}

export function SkillBadges({
  groups,
  sectionId,
  variant = 'pills',
  className = '',
}: SkillBadgesProps) {
  const { isEditable, updateSectionItem } = useResumeEditor();

  const activeGroups = isEditable
    ? groups
    : groups.filter((g) => g.name.trim() || g.keywords.some((k) => k.trim()));

  if (!activeGroups.length) return null;

  if (!isEditable || !sectionId) {
    if (variant === 'inline') {
      return (
        <div className={`skills-inline-list ${className}`.trim()}>
          {activeGroups.map((g) => {
            const kws = g.keywords.map((k) => k.trim()).filter(Boolean);
            if (!kws.length && !g.name.trim()) return null;
            return (
              <div className="skill-group-inline" key={g.id}>
                {g.name.trim() && <strong className="skill-group-name">{g.name}: </strong>}
                <span className="skill-group-keywords">{kws.join(', ')}</span>
              </div>
            );
          })}
        </div>
      );
    }

    if (variant === 'bars') {
      return (
        <div className={`skills-bars-container ${className}`.trim()}>
          {activeGroups.map((group) => {
            const kws = group.keywords.map((k) => k.trim()).filter(Boolean);
            if (!kws.length) return null;
            return (
              <div className="skill-group-bars" key={group.id}>
                {group.name.trim() && (
                  <h4 className="skill-group-title">{group.name}</h4>
                )}
                <div className="skill-bars-list">
                  {kws.map((keyword, i) => {
                    const match = keyword.match(/^(.*?)(?:\s*\((\d+)%\)|\s*:\s*(\d+)%)?$/);
                    const name = match && match[1] ? match[1].trim() : keyword;
                    const pct = match && (match[2] || match[3])
                      ? Math.min(100, Math.max(10, parseInt(match[2] || match[3], 10)))
                      : Math.max(65, 95 - (i % 5) * 7);
                    return (
                      <div key={i} className="skill-bar-row">
                        <div className="skill-bar-header">
                          <span className="skill-bar-name">{name}</span>
                          <span className="skill-bar-pct tabular-nums">{pct}%</span>
                        </div>
                        <div className="skill-bar-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                          <div className="skill-bar-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    return (
      <div className={`skills-badges-container ${className}`.trim()}>
        {activeGroups.map((group) => {
          const kws = group.keywords.map((k) => k.trim()).filter(Boolean);
          if (!kws.length) return null;
          return (
            <div className="skill-group-block" key={group.id}>
              {group.name.trim() && (
                <h4 className="skill-group-title">{group.name}</h4>
              )}
              <ul className={`skill-badges-list skill-badges--${variant}`}>
                {kws.map((keyword, i) => (
                  <li key={i} className="skill-badge">
                    {keyword}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    );
  }

  // Interactive editing mode
  const handleKeywordsChange = (groupId: string, str: string) => {
    const keywords = str
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);
    updateSectionItem(sectionId, groupId, { keywords });
  };

  return (
    <div className={`skills-inline-list ${className}`.trim()}>
      {activeGroups.map((g) => {
        const kwsStr = g.keywords.join(', ');
        return (
          <div className="skill-group-inline" key={g.id}>
            <InlineEditable
              as="strong"
              className="skill-group-name"
              value={g.name}
              onChange={(name) => updateSectionItem(sectionId, g.id, { name })}
              placeholder="Categoría / Grupo"
            />
            {': '}
            <InlineEditable
              as="span"
              className="skill-group-keywords"
              value={kwsStr}
              onChange={(val) => handleKeywordsChange(g.id, val)}
              placeholder="React, TypeScript, Next.js, Node.js..."
            />
          </div>
        );
      })}
    </div>
  );
}
