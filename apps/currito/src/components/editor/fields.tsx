import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { MESES_CORTO } from '../../lib/dates';
import type { DateRef } from '../../types/resume';
import { Select } from '../ui/Select';

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <textarea rows={rows} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

export function ToggleField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="field field--toggle">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

export function MonthYearPicker({
  label,
  value,
  onChange,
  disabled,
}: {
  label: string;
  value: DateRef | null;
  onChange: (v: DateRef | null) => void;
  disabled?: boolean;
}) {
  return (
    <div className="month-year">
      <span className="field-label">{label}</span>
      <div className="month-year-inputs">
        <Select
          className="select--month"
          options={[
            { value: '', label: 'Mes' },
            ...MESES_CORTO.slice(1).map((m, i) => ({ value: String(i + 1), label: m })),
          ]}
          value={value?.month ? String(value.month) : ''}
          disabled={disabled}
          onChange={(v) => {
            const month = v ? Number(v) : undefined;
            onChange(value ? { ...value, month } : { year: new Date().getFullYear(), month });
          }}
          ariaLabel="Mes"
        />
        {/* Año: input de texto + teclado numérico (sin spinners nativos de number) */}
        <input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          placeholder="Año"
          value={value?.year?.toString() ?? ''}
          disabled={disabled}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
            if (!digits) {
              // El año es obligatorio: si se vacía, se restaura el valor previo.
              e.target.value = value?.year?.toString() ?? '';
              return;
            }
            onChange(value ? { ...value, year: Number(digits) } : { year: Number(digits) });
          }}
        />
      </div>
    </div>
  );
}

export function DateRangeFields({
  start,
  end,
  current,
  onStart,
  onEnd,
  onCurrent,
  currentLabel = 'Actual / en curso',
}: {
  start: DateRef | null;
  end: DateRef | null;
  current: boolean;
  onStart: (v: DateRef | null) => void;
  onEnd: (v: DateRef | null) => void;
  onCurrent: (v: boolean) => void;
  currentLabel?: string;
}) {
  return (
    <div className="date-range-fields">
      <MonthYearPicker label="Inicio" value={start} onChange={onStart} />
      {!current && <MonthYearPicker label="Fin" value={end} onChange={onEnd} />}
      <label className="field field--toggle">
        <input type="checkbox" checked={current} onChange={(e) => onCurrent(e.target.checked)} />
        <span>{currentLabel}</span>
      </label>
    </div>
  );
}

export function StringListEditor({
  values,
  onChange,
  placeholder,
  addLabel = 'Agregar ítem',
}: {
  values: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
  addLabel?: string;
}) {
  return (
    <div className="string-list">
      {values.map((v, i) => (
        <div className="string-row" key={i}>
          <input
            value={v}
            placeholder={placeholder}
            onChange={(e) => {
              const next = [...values];
              next[i] = e.target.value;
              onChange(next);
            }}
          />
          <button type="button" className="btn-icon" title="Quitar" onClick={() => onChange(values.filter((_, j) => j !== i))}>
            ✕
          </button>
        </div>
      ))}
      <button type="button" className="btn-secondary" onClick={() => onChange([...values, ''])}>
        + {addLabel}
      </button>
    </div>
  );
}

export interface ListEditorProps<T extends { id: string }> {
  items: T[];
  onChange: (items: T[]) => void;
  makeItem: () => T;
  renderItem: (item: T, patch: (p: Partial<T>) => void) => ReactNode;
  addLabel: string;
  getItemTitle?: (item: T, index: number) => string;
}

export function ListEditor<T extends { id: string }>({
  items,
  onChange,
  makeItem,
  renderItem,
  addLabel,
  getItemTitle,
}: ListEditorProps<T>) {
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});

  const toggleCollapse = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAdd = () => {
    const newItem = makeItem();
    onChange([...items, newItem]);
    setCollapsedIds((prev) => ({ ...prev, [newItem.id]: false }));
  };

  return (
    <div className="list-editor">
      {items.map((item, index) => {
        const isCollapsed = Boolean(collapsedIds[item.id]);
        const title = getItemTitle ? getItemTitle(item, index) : `Ítem ${index + 1}`;

        return (
          <div
            className={`item-card ${isCollapsed ? 'item-card--collapsed' : 'item-card--expanded'}`}
            key={item.id}
          >
            <div className="item-card-head">
              <button
                type="button"
                className="item-card-header-toggle"
                onClick={() => toggleCollapse(item.id)}
                aria-expanded={!isCollapsed}
                title={isCollapsed ? 'Desplegar ítem' : 'Colapsar ítem'}
              >
                <ChevronDown
                  size={16}
                  className={`item-card-chevron ${isCollapsed ? '' : 'item-card-chevron--open'}`}
                  aria-hidden="true"
                />
                <span className="item-card-title">{title}</span>
              </button>
              <div className="item-card-actions">
                <button
                  type="button"
                  className="btn-link-danger"
                  onClick={() => onChange(items.filter((x) => x.id !== item.id))}
                  title="Eliminar este ítem"
                  aria-label="Eliminar ítem"
                >
                  Quitar
                </button>
              </div>
            </div>

            <div className={`accordion-body ${isCollapsed ? 'accordion-body--collapsed' : ''}`}>
              <div className="accordion-inner">
                {renderItem(item, (patch) =>
                  onChange(items.map((x) => (x.id === item.id ? { ...x, ...patch } : x)))
                )}
              </div>
            </div>
          </div>
        );
      })}
      <button type="button" className="btn-secondary" onClick={handleAdd}>
        + {addLabel}
      </button>
    </div>
  );
}

export function CommaInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
}) {
  return (
    <TextField
      label={label}
      value={value.join(', ')}
      placeholder="React, TypeScript, CSS"
      onChange={(v) => onChange(v.split(',').map((s) => s.trim()).filter(Boolean))}
    />
  );
}
