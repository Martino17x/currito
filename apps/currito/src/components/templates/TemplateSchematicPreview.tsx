import type { TemplateId } from '../../types/resume';
import { getPresetByTemplateId } from '../../data/presets';
import { RealResumeThumbnail } from './RealResumeThumbnail';

export interface TemplateSchematicPreviewProps {
  templateId: TemplateId;
  accentColor?: string;
  className?: string;
}

/**
 * Miniatura canónica de alta fidelidad.
 * Renderiza el documento real a microescala con RealResumeThumbnail.
 */
export function TemplateSchematicPreview({
  templateId,
  accentColor,
  className = 'tpl-schematic',
}: TemplateSchematicPreviewProps) {
  const preset = getPresetByTemplateId(templateId);
  const resume = accentColor
    ? { ...preset, theme: { ...preset.theme, accentColor } }
    : preset;

  return <RealResumeThumbnail resume={resume} className={className} />;
}

export { RealResumeThumbnail };
