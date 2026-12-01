import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FONT_CATEGORY_LABELS,
  FONT_LIST,
  ensureFontLoaded,
  ensureFontsBatchLoaded,
  getFontMeta,
  type FontCategory,
} from '../../lib/fonts';
import type { FontId } from '../../types/theme';

const CATEGORIES: Array<FontCategory | 'all'> = ['all', 'sans', 'serif', 'display', 'handwriting', 'mono'];

export function FontPicker({
  value,
  onChange,
  compact = false,
  placeholder = 'Elegir tipografía…',
  allowInherit = false,
  inheritLabel = 'Igual que el cuerpo',
}: {
  value?: FontId;
  onChange: (fontId: FontId) => void;
  compact?: boolean;
  placeholder?: string;
  allowInherit?: boolean;
  inheritLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FontCategory | 'all'>('all');
  const rootRef = useRef<HTMLDivElement>(null);

  const selectedMeta = value ? getFontMeta(value) : null;

  useEffect(() => {
    if (value) ensureFontLoaded(value);
  }, [value]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FONT_LIST.filter((f) => {
      if (category !== 'all' && f.category !== category) return false;
      if (q && !f.label.toLowerCase().includes(q) && !f.id.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, category]);

  // Cargar las primeras 24 fuentes visibles al abrir/filtrar para que el usuario vea la vista previa real.
  useEffect(() => {
    if (!open) return;
    ensureFontsBatchLoaded(filtered.slice(0, 24).map((f) => f.id));
  }, [open, filtered]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={`font-picker ${compact ? 'font-picker--compact' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="font-picker__trigger"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        title="Buscar entre más de 100 tipografías"
      >
        <span
          className="font-picker__current"
          style={selectedMeta ? { fontFamily: selectedMeta.css } : undefined}
        >
          {selectedMeta ? selectedMeta.label : allowInherit ? inheritLabel : placeholder}
        </span>
        <span className="font-picker__count">{FONT_LIST.length}</span>
      </button>

      {open && (
        <div className="font-picker__popover" role="listbox">
          <div className="font-picker__search-wrap">
            <input
              type="text"
              className="font-picker__search"
              placeholder={`Buscar entre ${FONT_LIST.length} fuentes…`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>

          <div className="font-picker__cats">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`font-picker__cat ${category === cat ? 'font-picker__cat--active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {FONT_CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          <div className="font-picker__list">
            {allowInherit && !query.trim() && category === 'all' && (
              <button
                type="button"
                className={`font-picker__item ${!value ? 'font-picker__item--active' : ''}`}
                onClick={() => {
                  onChange('');
                  setOpen(false);
                }}
              >
                <span>{inheritLabel}</span>
              </button>
            )}

            {filtered.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`font-picker__item ${value === f.id ? 'font-picker__item--active' : ''}`}
                onMouseEnter={() => ensureFontLoaded(f.id)}
                onClick={() => {
                  ensureFontLoaded(f.id);
                  onChange(f.id);
                  setOpen(false);
                }}
              >
                <span className="font-picker__item-name" style={{ fontFamily: f.css }}>
                  {f.label}
                </span>
                <span className="font-picker__item-meta">
                  {f.safe ? 'ATS' : FONT_CATEGORY_LABELS[f.category]}
                </span>
              </button>
            ))}

            {filtered.length === 0 && (
              <div className="font-picker__empty">Sin fuentes para "{query}"</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
