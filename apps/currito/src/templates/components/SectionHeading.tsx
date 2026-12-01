import type { ReactNode } from 'react';
import type { HeaderStyle } from '../../types/theme';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

export interface SectionHeadingProps {
  children?: ReactNode;
  style?: HeaderStyle;
  className?: string;
  id?: string;
  sectionId?: string;
  title?: string;
}

export function SectionHeading({
  children,
  style = 'accent-bar',
  className = '',
  id,
  sectionId,
  title,
}: SectionHeadingProps) {
  const { isEditable, updateSectionTitle } = useResumeEditor();

  const baseClass = 'sec-title';
  const styleClass =
    style === 'underline'
      ? 'sec-title--underline'
      : style === 'simple'
        ? 'sec-title--simple'
        : 'sec-title--bar';

  return (
    <h2 id={id} className={`${baseClass} ${styleClass} ${className}`.trim()}>
      {isEditable && sectionId && typeof title === 'string' ? (
        <InlineEditable
          as="span"
          value={title}
          onChange={(newTitle) => updateSectionTitle(sectionId, newTitle)}
          placeholder="Título de sección"
        />
      ) : (
        <span>{children ?? title}</span>
      )}
    </h2>
  );
}
