import type { ComponentType } from 'react';
import type { Resume, TemplateId } from '../types/resume';

export type TemplateCategory = 'ats' | 'tech' | 'executive' | 'creative' | 'minimal' | 'editorial';

export type SupportedLayout = 'single-column' | 'two-column' | 'sidebar';

export interface TemplateDefinition {
  id: TemplateId;
  name: string;
  category: TemplateCategory;
  description: string;
  badge?: string;
  isAtsGuaranteed: boolean;
  supportedLayouts: SupportedLayout[];
  thumbnail?: string;
  component: ComponentType<{ resume: Resume }>;
}
