import type { CertificateItem as CertificateItemType } from '../../types/resume';
import { InlineEditable } from '../../components/preview/InlineEditable';
import { useResumeEditor } from '../../components/preview/ResumeEditorContext';

function formatCertDate(value: string): string {
  if (!value) return '';
  const [year, month] = value.split('-');
  if (!month) return year;
  const names = ['', 'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const m = Number(month);
  return `${names[m] ?? month} ${year}`;
}

export interface CertificateItemProps {
  item: CertificateItemType;
  sectionId?: string;
  className?: string;
  variant?: 'standard' | 'compact' | 'sidebar';
}

export function CertificateItemView({
  item,
  sectionId,
  className = '',
  variant = 'standard',
}: CertificateItemProps) {
  const { isEditable, updateSectionItem } = useResumeEditor();
  const dateStr = formatCertDate(item.date);

  if (!isEditable || !sectionId) {
    const details = [item.issuer.trim(), dateStr].filter(Boolean).join(' · ');
    return (
      <li className={`cert-row cert-row--${variant} ${className}`.trim()}>
        <span className="cert-name">{item.name}</span>
        {details && <span className="cert-sub entry-sub">{details}</span>}
      </li>
    );
  }

  return (
    <li className={`cert-row cert-row--${variant} ${className}`.trim()}>
      <InlineEditable
        as="span"
        className="cert-name"
        value={item.name}
        onChange={(name) => updateSectionItem(sectionId, item.id, { name })}
        placeholder="Nombre del certificado"
      />
      <span className="entry-sep"> · </span>
      <InlineEditable
        as="span"
        className="cert-sub entry-sub"
        value={item.issuer}
        onChange={(issuer) => updateSectionItem(sectionId, item.id, { issuer })}
        placeholder="Emisor (ej: AWS, Google)"
      />
      {dateStr && <span className="cert-sub entry-sub"> · {dateStr}</span>}
    </li>
  );
}

export function CertificateList({
  items,
  sectionId,
  variant = 'standard',
  className = '',
}: {
  items: CertificateItemType[];
  sectionId?: string;
  variant?: 'standard' | 'compact' | 'sidebar';
  className?: string;
}) {
  const { isEditable } = useResumeEditor();
  const validItems = isEditable
    ? items
    : items.filter((i) => i.name.trim() || i.issuer.trim());

  if (!validItems.length) return null;

  return (
    <ul className={`cert-list cert-list--${variant} ${className}`.trim()}>
      {validItems.map((item) => (
        <CertificateItemView key={item.id} item={item} sectionId={sectionId} variant={variant} />
      ))}
    </ul>
  );
}
