import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { useResumeEditor } from './ResumeEditorContext';

export interface InlineEditableProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'a' | 'strong' | 'em';
  href?: string;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  disabled?: boolean;
  onEnter?: () => void;
  onBackspaceEmpty?: () => void;
  children?: ReactNode;
}

export function InlineEditable({
  value,
  onChange,
  placeholder,
  multiline = false,
  as: Component = 'span',
  href,
  className = '',
  style,
  ariaLabel,
  disabled = false,
  onEnter,
  onBackspaceEmpty,
}: InlineEditableProps) {
  const { isEditable } = useResumeEditor();
  const editable = isEditable && !disabled;
  const ref = useRef<HTMLElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  // Sincronizar el contenido interno cuando cambia la prop value desde afuera (solo si no está enfocado)
  useEffect(() => {
    if (ref.current && !isFocused) {
      if (ref.current.textContent !== value) {
        ref.current.textContent = value;
      }
    }
  }, [value, isFocused]);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    if (!ref.current) return;
    const text = ref.current.textContent || '';
    if (text !== value) {
      onChange(text);
    }
  }, [value, onChange]);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLElement>) => {
      if (!multiline && e.key === 'Enter') {
        e.preventDefault();
        ref.current?.blur();
        onEnter?.();
      } else if (multiline && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        ref.current?.blur();
      } else if (e.key === 'Backspace') {
        const text = ref.current?.textContent ?? '';
        if (text.length === 0 && onBackspaceEmpty) {
          e.preventDefault();
          onBackspaceEmpty();
        }
      }
    },
    [multiline, onEnter, onBackspaceEmpty],
  );

  const handleClick = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      if (editable) {
        e.stopPropagation();
      }
    },
    [editable],
  );

  if (!editable) {
    if (Component === 'a' && href) {
      return (
        <a
          href={href}
          className={className}
          style={style}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          aria-label={ariaLabel}
        >
          {value || placeholder}
        </a>
      );
    }
    const StaticTag = Component;
    return (
      <StaticTag className={className} style={style} aria-label={ariaLabel}>
        {value}
      </StaticTag>
    );
  }

  const Tag = Component;
  const isEmpty = !value || value.trim() === '';

  return (
    <Tag
      ref={ref as any}
      contentEditable
      suppressContentEditableWarning
      role="textbox"
      tabIndex={0}
      aria-label={ariaLabel || placeholder}
      aria-multiline={multiline}
      className={`inline-editable ${isFocused ? 'inline-editable--focused' : ''} ${
        isEmpty ? 'inline-editable--empty' : ''
      } ${className}`.trim()}
      style={style}
      data-placeholder={placeholder}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
      onPointerDown={(e) => e.stopPropagation()}
    >
      {value}
    </Tag>
  );
}
