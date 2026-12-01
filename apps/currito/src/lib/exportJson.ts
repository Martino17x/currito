import { DEFAULT_THEME, createResume } from '../data/defaults';
import { formatDateRefToJson } from './dates';
import { uid } from './id';
import { slugify } from './exportPdf';
import type { DateRef, Resume, Section } from '../types/resume';
import { ResumeSchema, TemplateIdSchema, formatZodError } from '../schemas/resume.schema';

/* eslint-disable @typescript-eslint/no-explicit-any */

function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportJsonResume(resume: Resume) {
  downloadJson(`currito-${slugify(resume.documentName)}.json`, resume);
}

export type JsonExportFormat = 'curri' | 'jsonresume';

export interface JsonExportOptions {
  format: JsonExportFormat;
  includePhoto: boolean;
  includeTheme: boolean;
}

/** Convierte un CV de Currito al estándar JSON Resume (sin foto ni tema). */
export function resumeToJsonResume(resume: Resume): Record<string, unknown> {
  const basics = resume.sections.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const summary = resume.sections.find((s): s is Extract<Section, { type: 'summary' }> => s.type === 'summary');
  const exp = resume.sections.find((s): s is Extract<Section, { type: 'experience' }> => s.type === 'experience');
  const edu = resume.sections.find((s): s is Extract<Section, { type: 'education' }> => s.type === 'education');
  const skills = resume.sections.find((s): s is Extract<Section, { type: 'skills' }> => s.type === 'skills');
  const langs = resume.sections.find((s): s is Extract<Section, { type: 'languages' }> => s.type === 'languages');
  const projs = resume.sections.find((s): s is Extract<Section, { type: 'projects' }> => s.type === 'projects');
  const certs = resume.sections.find((s): s is Extract<Section, { type: 'certificates' }> => s.type === 'certificates');

  return {
    basics: {
      name: basics?.fields.name ?? '',
      label: basics?.fields.label ?? '',
      email: basics?.fields.email ?? '',
      phone: basics?.fields.phone ?? '',
      url: basics?.fields.website ?? '',
      summary: summary?.text ?? '',
      location: { city: basics?.fields.location ?? '' },
      profiles: basics?.fields.linkedin
        ? [{ network: 'LinkedIn', url: basics.fields.linkedin }]
        : [],
    },
    work:
      exp?.items.map((w) => ({
        name: w.company,
        position: w.position,
        startDate: formatDateRefToJson(w.start),
        endDate: w.current ? undefined : formatDateRefToJson(w.end),
        summary: w.summary,
        highlights: w.highlights,
      })) ?? [],
    education:
      edu?.items.map((e) => ({
        institution: e.institution,
        area: e.degree,
        startDate: formatDateRefToJson(e.start),
        endDate: e.current ? undefined : formatDateRefToJson(e.end),
        description: e.description,
      })) ?? [],
    skills:
      skills?.groups.map((g) => ({
        name: g.name,
        keywords: g.keywords,
      })) ?? [],
    languages:
      langs?.items.map((l) => ({
        language: l.language,
        fluency: l.level,
      })) ?? [],
    projects:
      projs?.items.map((p) => ({
        name: p.name,
        url: p.url,
        startDate: formatDateRefToJson(p.start),
        endDate: p.current ? undefined : formatDateRefToJson(p.end),
        description: p.summary,
        highlights: p.highlights,
      })) ?? [],
    certificates:
      certs?.items.map((c) => ({
        name: c.name,
        issuer: c.issuer,
        date: c.date,
      })) ?? [],
  };
}

export function exportJsonResumeWithOptions(resume: Resume, options: JsonExportOptions) {
  const filename = `currito-${slugify(resume.documentName)}.json`;
  if (options.format === 'jsonresume') {
    downloadJson(filename, resumeToJsonResume(resume));
    return;
  }
  const copy = structuredClone(resume);
  if (!options.includePhoto) {
    const basics = copy.sections.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
    if (basics) basics.fields.photo = null;
  }
  const data: unknown = options.includeTheme ? copy : { ...copy, theme: undefined };
  downloadJson(filename, data);
}

function dateRef(value: unknown): DateRef | null {
  if (typeof value !== 'string') return null;
  const match = /^(\d{4})(?:-(\d{2}))?/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  if (!year) return null;
  const month = match[2] ? Number(match[2]) : undefined;
  return { year, month: month && month >= 1 && month <= 12 ? month : undefined };
}

function sanitizeNativeSections(sections: any[]): Section[] {
  if (!Array.isArray(sections)) return [];
  const validSections: Section[] = [];
  for (const s of sections) {
    if (!s || typeof s !== 'object' || !s.type) continue;
    const base = {
      id: typeof s.id === 'string' && s.id ? s.id : uid(),
      title: typeof s.title === 'string' ? s.title : '',
      visible: typeof s.visible === 'boolean' ? s.visible : true,
    };
    switch (s.type) {
      case 'basics':
        validSections.push({
          ...base,
          type: 'basics',
          title: base.title || 'Datos personales',
          fields: {
            name: s.fields?.name ?? '',
            label: s.fields?.label ?? '',
            email: s.fields?.email ?? '',
            phone: s.fields?.phone ?? '',
            location: s.fields?.location ?? '',
            linkedin: s.fields?.linkedin ?? '',
            website: s.fields?.website ?? '',
            photo: typeof s.fields?.photo === 'string' ? s.fields.photo : null,
          },
        });
        break;
      case 'summary':
        validSections.push({
          ...base,
          type: 'summary',
          title: base.title || 'Resumen profesional',
          text: typeof s.text === 'string' ? s.text : '',
        });
        break;
      case 'experience':
        validSections.push({
          ...base,
          type: 'experience',
          title: base.title || 'Experiencia laboral',
          items: Array.isArray(s.items)
            ? s.items.map((i: any) => ({
                id: typeof i?.id === 'string' && i.id ? i.id : uid(),
                position: i?.position ?? '',
                company: i?.company ?? '',
                location: i?.location ?? '',
                start: i?.start ? { year: Number(i.start.year) || new Date().getFullYear(), month: i.start.month } : null,
                end: i?.end ? { year: Number(i.end.year) || new Date().getFullYear(), month: i.end.month } : null,
                current: Boolean(i?.current),
                summary: i?.summary ?? '',
                highlights: Array.isArray(i?.highlights) ? i.highlights.filter((h: any) => typeof h === 'string') : [],
              }))
            : [],
        });
        break;
      case 'education':
        validSections.push({
          ...base,
          type: 'education',
          title: base.title || 'Educación',
          items: Array.isArray(s.items)
            ? s.items.map((i: any) => ({
                id: typeof i?.id === 'string' && i.id ? i.id : uid(),
                degree: i?.degree ?? '',
                institution: i?.institution ?? '',
                location: i?.location ?? '',
                start: i?.start ? { year: Number(i.start.year) || new Date().getFullYear(), month: i.start.month } : null,
                end: i?.end ? { year: Number(i.end.year) || new Date().getFullYear(), month: i.end.month } : null,
                current: Boolean(i?.current),
                description: i?.description ?? '',
              }))
            : [],
        });
        break;
      case 'skills':
        validSections.push({
          ...base,
          type: 'skills',
          title: base.title || 'Habilidades',
          groups: Array.isArray(s.groups)
            ? s.groups.map((g: any) => ({
                id: typeof g?.id === 'string' && g.id ? g.id : uid(),
                name: g?.name ?? '',
                keywords: Array.isArray(g?.keywords) ? g.keywords.filter((k: any) => typeof k === 'string') : [],
              }))
            : [],
        });
        break;
      case 'languages':
        validSections.push({
          ...base,
          type: 'languages',
          title: base.title || 'Idiomas',
          items: Array.isArray(s.items)
            ? s.items.map((i: any) => ({
                id: typeof i?.id === 'string' && i.id ? i.id : uid(),
                language: i?.language ?? '',
                level: i?.level ?? '',
              }))
            : [],
        });
        break;
      case 'projects':
        validSections.push({
          ...base,
          type: 'projects',
          title: base.title || 'Proyectos',
          items: Array.isArray(s.items)
            ? s.items.map((i: any) => ({
                id: typeof i?.id === 'string' && i.id ? i.id : uid(),
                name: i?.name ?? '',
                url: i?.url ?? '',
                start: i?.start ? { year: Number(i.start.year) || new Date().getFullYear(), month: i.start.month } : null,
                end: i?.end ? { year: Number(i.end.year) || new Date().getFullYear(), month: i.end.month } : null,
                current: Boolean(i?.current),
                summary: i?.summary ?? '',
                highlights: Array.isArray(i?.highlights) ? i.highlights.filter((h: any) => typeof h === 'string') : [],
              }))
            : [],
        });
        break;
      case 'certificates':
        validSections.push({
          ...base,
          type: 'certificates',
          title: base.title || 'Certificaciones',
          items: Array.isArray(s.items)
            ? s.items.map((i: any) => ({
                id: typeof i?.id === 'string' && i.id ? i.id : uid(),
                name: i?.name ?? '',
                issuer: i?.issuer ?? '',
                date: typeof i?.date === 'string' ? i.date : '',
              }))
            : [],
        });
        break;
      case 'interests':
        validSections.push({
          ...base,
          type: 'interests',
          title: base.title || 'Intereses',
          items: Array.isArray(s.items) ? s.items.filter((item: any) => typeof item === 'string') : [],
        });
        break;
      case 'custom':
        validSections.push({
          ...base,
          type: 'custom',
          title: base.title || 'Sección personalizada',
          items: Array.isArray(s.items)
            ? s.items.map((i: any) => ({
                id: typeof i?.id === 'string' && i.id ? i.id : uid(),
                heading: i?.heading ?? '',
                value: i?.value ?? '',
                url: i?.url ?? '',
              }))
            : [],
        });
        break;
    }
  }
  return validSections;
}

export function normalizeNative(json: any): Resume {
  const candidate = {
    id: typeof json.id === 'string' && json.id ? json.id : uid(),
    documentName: typeof json.documentName === 'string' && json.documentName ? json.documentName : (json.title || 'CV importado'),
    updatedAt: typeof json.updatedAt === 'string' ? json.updatedAt : new Date().toISOString(),
    templateId: (TemplateIdSchema.options as readonly string[]).includes(json.templateId)
      ? json.templateId
      : 'modern',
    theme: { ...DEFAULT_THEME, ...(json.theme ?? {}) },
    sections: sanitizeNativeSections(json.sections),
  };

  const parsed = ResumeSchema.safeParse(candidate);
  if (!parsed.success) {
    throw new Error(`El archivo de CV tiene errores de estructura:\n${formatZodError(parsed.error)}`);
  }
  return parsed.data;
}

export function fromJsonResume(json: any): Resume {
  const resume = createResume(json.basics?.name ? `CV de ${json.basics.name}` : 'CV importado');
  const basics = json.basics ?? {};
  const basicsSec = resume.sections.find((s): s is Extract<Section, { type: 'basics' }> => s.type === 'basics');
  const summarySec = resume.sections.find((s): s is Extract<Section, { type: 'summary' }> => s.type === 'summary');
  const expSec = resume.sections.find((s): s is Extract<Section, { type: 'experience' }> => s.type === 'experience');
  const eduSec = resume.sections.find((s): s is Extract<Section, { type: 'education' }> => s.type === 'education');
  const skillSec = resume.sections.find((s): s is Extract<Section, { type: 'skills' }> => s.type === 'skills');
  const langSec = resume.sections.find((s): s is Extract<Section, { type: 'languages' }> => s.type === 'languages');
  const projSec = resume.sections.find((s): s is Extract<Section, { type: 'projects' }> => s.type === 'projects');
  const certSec = resume.sections.find((s): s is Extract<Section, { type: 'certificates' }> => s.type === 'certificates');

  if (basicsSec) {
    basicsSec.fields = {
      name: basics.name ?? '',
      label: basics.label ?? '',
      email: basics.email ?? '',
      phone: basics.phone ?? '',
      location: [basics.location?.city, basics.location?.region, basics.location?.address]
        .filter(Boolean)
        .join(', '),
      linkedin: (basics.profiles ?? []).find((p: any) => /linkedin/i.test(p?.network ?? ''))?.url ?? '',
      website: basics.url ?? '',
      photo: basics.image || null,
    };
  }
  if (summarySec) summarySec.text = basics.summary ?? '';

  if (expSec && Array.isArray(json.work)) {
    expSec.items = json.work.map((w: any) => ({
      id: uid(),
      position: w.position ?? '',
      company: w.name ?? '',
      location: '',
      start: dateRef(w.startDate),
      end: dateRef(w.endDate),
      current: Boolean(!w.endDate),
      summary: w.summary ?? '',
      highlights: Array.isArray(w.highlights) ? w.highlights : [],
    }));
  }

  if (eduSec && Array.isArray(json.education)) {
    eduSec.items = json.education.map((e: any) => ({
      id: uid(),
      degree: e.area ?? e.studyType ?? '',
      institution: e.institution ?? '',
      location: '',
      start: dateRef(e.startDate),
      end: dateRef(e.endDate),
      current: Boolean(!e.endDate),
      description: e.description ?? '',
    }));
  }

  if (skillSec && Array.isArray(json.skills)) {
    skillSec.groups = json.skills.map((s: any) => ({
      id: uid(),
      name: s.name ?? '',
      keywords: Array.isArray(s.keywords) ? s.keywords : [],
    }));
  }

  if (langSec && Array.isArray(json.languages)) {
    langSec.items = json.languages.map((l: any) => ({
      id: uid(),
      language: l.language ?? '',
      level: l.fluency ?? '',
    }));
  }

  if (projSec && Array.isArray(json.projects)) {
    projSec.items = json.projects.map((p: any) => ({
      id: uid(),
      name: p.name ?? '',
      url: p.url ?? '',
      start: dateRef(p.startDate),
      end: dateRef(p.endDate),
      current: Boolean(!p.endDate),
      summary: p.description ?? '',
      highlights: Array.isArray(p.highlights) ? p.highlights : [],
    }));
  }

  if (certSec && Array.isArray(json.certificates)) {
    certSec.items = json.certificates.map((c: any) => ({
      id: uid(),
      name: c.name ?? '',
      issuer: c.issuer ?? '',
      date: typeof c.date === 'string' ? c.date.slice(0, 7) : '',
    }));
  }

  const parsed = ResumeSchema.safeParse(resume);
  if (!parsed.success) {
    throw new Error(`Error al procesar el formato JSON Resume:\n${formatZodError(parsed.error)}`);
  }

  return parsed.data;
}

export async function importResumeFile(file: File): Promise<Resume> {
  let text: string;
  try {
    text = await file.text();
  } catch {
    throw new Error('No se pudo leer el archivo seleccionado.');
  }

  let json: any;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error('El archivo no contiene una sintaxis JSON válida.');
  }

  if (!json || typeof json !== 'object') {
    throw new Error('El archivo JSON no contiene un objeto válido.');
  }

  if (Array.isArray(json.sections)) {
    return normalizeNative(json);
  }
  if (json.basics || json.work || json.education || json.skills) {
    return fromJsonResume(json);
  }
  throw new Error('El archivo no parece un CV válido (no coincide con el formato Currito ni con JSON Resume).');
}
