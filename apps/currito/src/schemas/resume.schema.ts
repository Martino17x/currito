import { z } from 'zod';

/** Fecha estructurada. Mes opcional (1-12), año obligatorio (formato ATS-safe MM/YYYY). */
export const DateRefSchema = z.object({
  month: z.number().int().min(1).max(12).optional(),
  year: z.number().int(),
});

export const BasicsProfileSchema = z.object({
  network: z.string().default(''),
  username: z.string().optional().default(''),
  url: z.string().default(''),
});

export const BasicsLocationSchema = z.object({
  address: z.string().optional().default(''),
  postalCode: z.string().optional().default(''),
  city: z.string().optional().default(''),
  countryCode: z.string().optional().default(''),
  region: z.string().optional().default(''),
});

/** Formato extendido de Basics (compatible con JSON Resume standard). */
export const BasicsSchema = z.object({
  name: z.string().default(''),
  label: z.string().default(''),
  email: z.string().default(''),
  phone: z.string().default(''),
  url: z.string().optional().default(''),
  summary: z.string().optional().default(''),
  location: z.union([z.string(), BasicsLocationSchema]).optional(),
  profiles: z.array(BasicsProfileSchema).optional().default([]),
});

/** Campos de la sección de Datos Personales nativa de Currito. */
export const BasicsFieldsSchema = z.object({
  name: z.string().default(''),
  label: z.string().default(''),
  email: z.string().default(''),
  phone: z.string().default(''),
  location: z.string().default(''),
  linkedin: z.string().default(''),
  website: z.string().default(''),
  photo: z.string().nullable().default(null), // base64 dataURL o URL
});

export const SectionBaseSchema = z.object({
  id: z.string(),
  title: z.string(),
  visible: z.boolean().default(true),
});

export const BasicsSectionSchema = SectionBaseSchema.extend({
  type: z.literal('basics'),
  fields: BasicsFieldsSchema,
});

export const SummarySectionSchema = SectionBaseSchema.extend({
  type: z.literal('summary'),
  text: z.string().default(''),
});

export const WorkItemSchema = z.object({
  id: z.string(),
  position: z.string().default(''),
  company: z.string().default(''),
  location: z.string().optional().default(''),
  start: DateRefSchema.nullable().default(null),
  end: DateRefSchema.nullable().default(null),
  current: z.boolean().default(false),
  summary: z.string().default(''),
  highlights: z.array(z.string()).default([]),
});

export const ExperienceSectionSchema = SectionBaseSchema.extend({
  type: z.literal('experience'),
  items: z.array(WorkItemSchema).default([]),
});

export const EducationItemSchema = z.object({
  id: z.string(),
  degree: z.string().default(''),
  institution: z.string().default(''),
  location: z.string().optional().default(''),
  start: DateRefSchema.nullable().default(null),
  end: DateRefSchema.nullable().default(null),
  current: z.boolean().default(false),
  description: z.string().default(''),
});

export const EducationSectionSchema = SectionBaseSchema.extend({
  type: z.literal('education'),
  items: z.array(EducationItemSchema).default([]),
});

export const SkillGroupSchema = z.object({
  id: z.string(),
  name: z.string().default(''),
  keywords: z.array(z.string()).default([]),
});

export const SkillsSectionSchema = SectionBaseSchema.extend({
  type: z.literal('skills'),
  groups: z.array(SkillGroupSchema).default([]),
});

export const LanguageItemSchema = z.object({
  id: z.string(),
  language: z.string().default(''),
  level: z.string().default(''),
});

export const LanguagesSectionSchema = SectionBaseSchema.extend({
  type: z.literal('languages'),
  items: z.array(LanguageItemSchema).default([]),
});

export const ProjectItemSchema = z.object({
  id: z.string(),
  name: z.string().default(''),
  url: z.string().optional().default(''),
  start: DateRefSchema.nullable().default(null),
  end: DateRefSchema.nullable().default(null),
  current: z.boolean().default(false),
  summary: z.string().default(''),
  highlights: z.array(z.string()).default([]),
});

export const ProjectsSectionSchema = SectionBaseSchema.extend({
  type: z.literal('projects'),
  items: z.array(ProjectItemSchema).default([]),
});

export const CertificateItemSchema = z.object({
  id: z.string(),
  name: z.string().default(''),
  issuer: z.string().default(''),
  date: z.string().default(''), // YYYY-MM o texto
});

export const CertificatesSectionSchema = SectionBaseSchema.extend({
  type: z.literal('certificates'),
  items: z.array(CertificateItemSchema).default([]),
});

export const InterestsSectionSchema = SectionBaseSchema.extend({
  type: z.literal('interests'),
  items: z.array(z.string()).default([]),
});

export const CustomItemSchema = z.object({
  id: z.string(),
  heading: z.string().default(''),
  value: z.string().default(''),
  url: z.string().optional().default(''),
});

export const CustomSectionSchema = SectionBaseSchema.extend({
  type: z.literal('custom'),
  items: z.array(CustomItemSchema).default([]),
});

export const SectionSchema = z.discriminatedUnion('type', [
  BasicsSectionSchema,
  SummarySectionSchema,
  ExperienceSectionSchema,
  EducationSectionSchema,
  SkillsSectionSchema,
  LanguagesSectionSchema,
  ProjectsSectionSchema,
  CertificatesSectionSchema,
  InterestsSectionSchema,
  CustomSectionSchema,
]);

export const SectionTypeSchema = z.enum([
  'basics',
  'summary',
  'experience',
  'education',
  'skills',
  'languages',
  'projects',
  'certificates',
  'interests',
  'custom',
]);

export const FontIdSchema = z.enum([
  'helvetica',
  'arial',
  'calibri',
  'roboto',
  'opensans',
  'verdana',
  'georgia',
  'times',
  'inter',
  'plus-jakarta',
  'sora',
  'playfair',
  'merriweather',
  'jetbrains-mono',
]);

export const SpacingPresetSchema = z.enum(['compact', 'comfortable', 'relaxed']);
export const HeaderStyleSchema = z.enum(['accent-bar', 'underline', 'simple']);
export const ColumnsPresetSchema = z.union([z.literal(1), z.literal(2)]);
export const TemplateIdSchema = z.enum([
  'modern',
  'classic',
  'minimal',
  'executive',
  'creative',
  'tech-developer',
  'ats-compact',
  'two-column-sidebar',
  'editorial-serif',
  'catalina-ux',
  'carla-sales',
  'hortencia-audit',
  'francisco-corporate',
  'emilia-retail',
  'andrade-marketing',
  'juliana-student',
  'alberto-finance',
]);

export const ThemeConfigSchema = z.object({
  accentColor: z.string().default('#1e3a5f'),
  primaryColor: z.string().optional(),
  fontFamily: FontIdSchema.default('helvetica'),
  font: FontIdSchema.optional(),
  baseFontSize: z.number().default(10),
  fontSize: z.number().optional(),
  headingScale: z.number().default(1.25),
  spacing: SpacingPresetSchema.default('comfortable'),
  headerStyle: HeaderStyleSchema.default('accent-bar'),
  columns: ColumnsPresetSchema.default(1),
  nameUppercase: z.boolean().default(true),
  contactLabels: z.boolean().default(false),
  template: TemplateIdSchema.optional(),
  margins: z.union([z.number(), z.record(z.string(), z.number())]).optional(),
});

export const ResumeSchema = z.object({
  id: z.string(),
  documentName: z.string().default('CV sin título'),
  title: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string(),
  templateId: TemplateIdSchema.default('modern'),
  theme: ThemeConfigSchema,
  basics: BasicsSchema.optional(),
  sections: z.array(SectionSchema),
  version: z.union([z.number(), z.string()]).optional(),
});

/* ================= Helper de Formateo de Errores Zod ================= */

export function formatZodError(error: z.ZodError): string {
  const issues = error.issues;
  if (!issues || issues.length === 0) return 'Error desconocido de validación.';
  return issues
    .map((issue) => {
      const fieldPath = issue.path.join('.');
      const prefix = fieldPath ? `[${fieldPath}] ` : '';
      return `${prefix}${issue.message}`;
    })
    .join('\n');
}

/* ================= Tipos Inferidos ================= */

export type DateRef = z.infer<typeof DateRefSchema>;
export type BasicsProfile = z.infer<typeof BasicsProfileSchema>;
export type BasicsLocation = z.infer<typeof BasicsLocationSchema>;
export type Basics = z.infer<typeof BasicsSchema>;
export type BasicsFields = z.infer<typeof BasicsFieldsSchema>;
export type SectionBase = z.infer<typeof SectionBaseSchema>;
export type BasicsSection = z.infer<typeof BasicsSectionSchema>;
export type SummarySection = z.infer<typeof SummarySectionSchema>;
export type WorkItem = z.infer<typeof WorkItemSchema>;
export type ExperienceSection = z.infer<typeof ExperienceSectionSchema>;
export type EducationItem = z.infer<typeof EducationItemSchema>;
export type EducationSection = z.infer<typeof EducationSectionSchema>;
export type SkillGroup = z.infer<typeof SkillGroupSchema>;
export type SkillsSection = z.infer<typeof SkillsSectionSchema>;
export type LanguageItem = z.infer<typeof LanguageItemSchema>;
export type LanguagesSection = z.infer<typeof LanguagesSectionSchema>;
export type ProjectItem = z.infer<typeof ProjectItemSchema>;
export type ProjectsSection = z.infer<typeof ProjectsSectionSchema>;
export type CertificateItem = z.infer<typeof CertificateItemSchema>;
export type CertificatesSection = z.infer<typeof CertificatesSectionSchema>;
export type InterestsSection = z.infer<typeof InterestsSectionSchema>;
export type CustomItem = z.infer<typeof CustomItemSchema>;
export type CustomSection = z.infer<typeof CustomSectionSchema>;
export type Section = z.infer<typeof SectionSchema>;
export type SectionType = z.infer<typeof SectionTypeSchema>;
export type FontId = z.infer<typeof FontIdSchema>;
export type SpacingPreset = z.infer<typeof SpacingPresetSchema>;
export type HeaderStyle = z.infer<typeof HeaderStyleSchema>;
export type ColumnsPreset = z.infer<typeof ColumnsPresetSchema>;
export type TemplateId = z.infer<typeof TemplateIdSchema>;
export type ThemeConfig = z.infer<typeof ThemeConfigSchema>;
export type Resume = z.infer<typeof ResumeSchema>;
