import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createCommercialSampleResume, createResume, createSampleResume, DEFAULT_THEME } from '../data/defaults';
import { uid } from '../lib/id';
import { ResumeSchema, TemplateIdSchema } from '../schemas/resume.schema';
import type { Resume, Section } from '../types/resume';
import type { ThemeConfig } from '../types/theme';

const now = () => new Date().toISOString();

/**
 * Valida y auto-repara un Resume cargado de almacenamiento externo o localStorage.
 * Si algún campo obligatorio falta o está desactualizado, lo completa con valores por defecto válidos.
 */
export function repairAndValidateResume(raw: unknown): Resume {
  if (!raw || typeof raw !== 'object') {
    return createResume('CV restaurado');
  }

  const r = raw as Record<string, any>;
  const baseResume = {
    id: typeof r.id === 'string' && r.id ? r.id : uid(),
    documentName: typeof r.documentName === 'string' && r.documentName ? r.documentName : (r.title || 'CV sin título'),
    updatedAt: typeof r.updatedAt === 'string' ? r.updatedAt : now(),
    templateId: (TemplateIdSchema.options as readonly string[]).includes(r.templateId)
      ? r.templateId
      : 'modern',
    theme: {
      ...DEFAULT_THEME,
      ...(r.theme && typeof r.theme === 'object' ? r.theme : {}),
    },
    sections: Array.isArray(r.sections) ? r.sections : [],
  };

  const parsed = ResumeSchema.safeParse(baseResume);
  if (parsed.success) {
    return parsed.data;
  }

  // Si falló por alguna sección con campos faltantes, filtramos/reparamos las secciones
  const sanitizedSections: Section[] = [];
  if (Array.isArray(r.sections)) {
    for (const s of r.sections) {
      if (!s || typeof s !== 'object' || !s.type) continue;
      const secBase = {
        id: typeof s.id === 'string' && s.id ? s.id : uid(),
        title: typeof s.title === 'string' ? s.title : '',
        visible: typeof s.visible === 'boolean' ? s.visible : true,
      };
      if (s.type === 'basics') {
        sanitizedSections.push({
          ...secBase,
          type: 'basics',
          title: secBase.title || 'Datos personales',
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
      } else if (s.type === 'summary') {
        sanitizedSections.push({
          ...secBase,
          type: 'summary',
          title: secBase.title || 'Resumen profesional',
          text: typeof s.text === 'string' ? s.text : '',
        });
      } else if (s.type === 'experience') {
        sanitizedSections.push({
          ...secBase,
          type: 'experience',
          title: secBase.title || 'Experiencia laboral',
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
                highlights: Array.isArray(i?.highlights) ? i.highlights : [],
              }))
            : [],
        });
      } else if (s.type === 'education') {
        sanitizedSections.push({
          ...secBase,
          type: 'education',
          title: secBase.title || 'Educación',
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
      } else if (s.type === 'skills') {
        sanitizedSections.push({
          ...secBase,
          type: 'skills',
          title: secBase.title || 'Habilidades',
          groups: Array.isArray(s.groups)
            ? s.groups.map((g: any) => ({
                id: typeof g?.id === 'string' && g.id ? g.id : uid(),
                name: g?.name ?? '',
                keywords: Array.isArray(g?.keywords) ? g.keywords : [],
              }))
            : [],
        });
      } else if (s.type === 'languages') {
        sanitizedSections.push({
          ...secBase,
          type: 'languages',
          title: secBase.title || 'Idiomas',
          items: Array.isArray(s.items)
            ? s.items.map((i: any) => ({
                id: typeof i?.id === 'string' && i.id ? i.id : uid(),
                language: i?.language ?? '',
                level: i?.level ?? '',
              }))
            : [],
        });
      } else if (s.type === 'projects') {
        sanitizedSections.push({
          ...secBase,
          type: 'projects',
          title: secBase.title || 'Proyectos',
          items: Array.isArray(s.items)
            ? s.items.map((i: any) => ({
                id: typeof i?.id === 'string' && i.id ? i.id : uid(),
                name: i?.name ?? '',
                url: i?.url ?? '',
                start: i?.start ? { year: Number(i.start.year) || new Date().getFullYear(), month: i.start.month } : null,
                end: i?.end ? { year: Number(i.end.year) || new Date().getFullYear(), month: i.end.month } : null,
                current: Boolean(i?.current),
                summary: i?.summary ?? '',
                highlights: Array.isArray(i?.highlights) ? i.highlights : [],
              }))
            : [],
        });
      } else if (s.type === 'certificates') {
        sanitizedSections.push({
          ...secBase,
          type: 'certificates',
          title: secBase.title || 'Certificaciones',
          items: Array.isArray(s.items)
            ? s.items.map((i: any) => ({
                id: typeof i?.id === 'string' && i.id ? i.id : uid(),
                name: i?.name ?? '',
                issuer: i?.issuer ?? '',
                date: typeof i?.date === 'string' ? i.date : '',
              }))
            : [],
        });
      } else if (s.type === 'interests') {
        sanitizedSections.push({
          ...secBase,
          type: 'interests',
          title: secBase.title || 'Intereses',
          items: Array.isArray(s.items) ? s.items.filter((item: any) => typeof item === 'string') : [],
        });
      } else if (s.type === 'custom') {
        sanitizedSections.push({
          ...secBase,
          type: 'custom',
          title: secBase.title || 'Sección personalizada',
          items: Array.isArray(s.items)
            ? s.items.map((i: any) => ({
                id: typeof i?.id === 'string' && i.id ? i.id : uid(),
                heading: i?.heading ?? '',
                value: i?.value ?? '',
                url: i?.url ?? '',
              }))
            : [],
        });
      }
    }
  }

  const repaired = {
    ...baseResume,
    sections: sanitizedSections,
  };

  const recheck = ResumeSchema.safeParse(repaired);
  return recheck.success ? recheck.data : createResume('CV nuevo');
}

interface ResumeStore {
  resumes: Resume[];
  activeResumeId: string | null;
  /** True cuando ya se sembró el CV de ejemplo en la primera visita. */
  seeded: boolean;
  /** True una vez que el preset comercial (Candela) existe/ya se sembró. */
  commercialSeeded: boolean;
  /** Versión de los presets sembrados: si el sample guardado es viejo, se regenera. */
  presetsVersion: number;
  addResume: (name?: string, templateId?: Resume['templateId']) => string;
  addSampleResume: () => string;
  addCommercialSampleResume: () => string;
  duplicateResume: (id: string) => string;
  deleteResume: (id: string) => void;
  setActiveResume: (id: string | null) => void;
  renameResume: (id: string, name: string) => void;
  setTemplate: (id: string, templateId: Resume['templateId']) => void;
  updateTheme: (id: string, updater: (t: ThemeConfig) => ThemeConfig) => void;
  addSection: (id: string, section: Section) => void;
  removeSection: (id: string, sectionId: string) => void;
  toggleSectionVisible: (id: string, sectionId: string) => void;
  renameSection: (id: string, sectionId: string, title: string) => void;
  reorderSections: (id: string, from: number, to: number) => void;
  moveSection: (id: string, sectionId: string, direction: 'up' | 'down') => void;
  duplicateSection: (id: string, sectionId: string) => string;
  updateSection: (id: string, sectionId: string, updater: (s: Section) => Section) => void;
  updateBasics: (id: string, fields: Partial<Extract<Section, { type: 'basics' }>['fields']>) => void;
  updateSectionTitle: (id: string, sectionId: string, title: string) => void;
  updateSectionText: (id: string, sectionId: string, text: string) => void;
  updateSectionItem: <T extends { id: string }>(id: string, sectionId: string, itemId: string, patch: Partial<T>) => void;
  removeSectionItem: (id: string, sectionId: string, itemId: string) => void;
  duplicateSectionItem: (id: string, sectionId: string, itemId: string) => string;
  addSectionItem: (id: string, sectionId: string, item: any) => void;
  importResume: (resume: Resume) => void;
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set, get) => ({
      resumes: [],
      activeResumeId: null,
      seeded: false,
      commercialSeeded: false,
      presetsVersion: 0,

      addResume: (name, templateId) => {
        const resume = createResume(name || 'CV nuevo', templateId || 'modern');
        set((state) => ({
          resumes: [...state.resumes, resume],
          activeResumeId: resume.id,
        }));
        return resume.id;
      },

      addSampleResume: () => {
        const resume = createSampleResume();
        set((state) => ({
          resumes: [...state.resumes, resume],
          activeResumeId: resume.id,
          seeded: true,
        }));
        return resume.id;
      },

      addCommercialSampleResume: () => {
        const resume = createCommercialSampleResume();
        set((state) => ({
          resumes: [...state.resumes, resume],
          activeResumeId: resume.id,
          seeded: true,
        }));
        return resume.id;
      },

      duplicateResume: (id) => {
        const source = get().resumes.find((r) => r.id === id);
        if (!source) return '';
        const copy: Resume = {
          ...structuredClone(source),
          id: uid(),
          documentName: `${source.documentName} (copia)`,
          updatedAt: now(),
        };
        set((state) => ({
          resumes: [...state.resumes, copy],
          activeResumeId: copy.id,
        }));
        return copy.id;
      },

      deleteResume: (id) => {
        set((state) => {
          const resumes = state.resumes.filter((r) => r.id !== id);
          const activeResumeId =
            state.activeResumeId === id ? resumes[resumes.length - 1]?.id ?? null : state.activeResumeId;
          return { resumes, activeResumeId };
        });
      },

      setActiveResume: (id) => set({ activeResumeId: id }),

      renameResume: (id, name) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id ? { ...r, documentName: name, updatedAt: now() } : r,
          ),
        })),

      setTemplate: (id, templateId) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id ? { ...r, templateId, updatedAt: now() } : r,
          ),
        })),

      updateTheme: (id, updater) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id ? { ...r, theme: updater(r.theme), updatedAt: now() } : r,
          ),
        })),

      addSection: (id, section) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id ? { ...r, sections: [...r.sections, section], updatedAt: now() } : r,
          ),
        })),

      removeSection: (id, sectionId) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id
              ? { ...r, sections: r.sections.filter((s) => s.id !== sectionId), updatedAt: now() }
              : r,
          ),
        })),

      toggleSectionVisible: (id, sectionId) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id
              ? {
                  ...r,
                  updatedAt: now(),
                  sections: r.sections.map((s) =>
                    s.id === sectionId ? { ...s, visible: !s.visible } : s,
                  ),
                }
              : r,
          ),
        })),

      renameSection: (id, sectionId, title) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id
              ? {
                  ...r,
                  updatedAt: now(),
                  sections: r.sections.map((s) => (s.id === sectionId ? { ...s, title } : s)),
                }
              : r,
          ),
        })),

      reorderSections: (id, from, to) =>
        set((state) => ({
          resumes: state.resumes.map((r) => {
            if (r.id !== id) return r;
            const sections = [...r.sections];
            const [moved] = sections.splice(from, 1);
            sections.splice(to, 0, moved);
            return { ...r, updatedAt: now(), sections };
          }),
        })),

      moveSection: (id, sectionId, direction) =>
        set((state) => ({
          resumes: state.resumes.map((r) => {
            if (r.id !== id) return r;
            const idx = r.sections.findIndex((s) => s.id === sectionId);
            if (idx < 0) return r;
            const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
            if (targetIdx < 0 || targetIdx >= r.sections.length) return r;
            const sections = [...r.sections];
            const [moved] = sections.splice(idx, 1);
            sections.splice(targetIdx, 0, moved);
            return { ...r, updatedAt: now(), sections };
          }),
        })),

      duplicateSection: (id, sectionId) => {
        let newSecId = '';
        set((state) => ({
          resumes: state.resumes.map((r) => {
            if (r.id !== id) return r;
            const idx = r.sections.findIndex((s) => s.id === sectionId);
            if (idx < 0) return r;
            const source = r.sections[idx];
            newSecId = uid();
            const copy = structuredClone(source);
            copy.id = newSecId;
            copy.title = `${source.title} (copia)`;
            if ('items' in copy && Array.isArray(copy.items)) {
              copy.items = copy.items.map((item: any) => ({
                ...item,
                id: uid(),
              }));
            } else if ('groups' in copy && Array.isArray(copy.groups)) {
              copy.groups = copy.groups.map((group: any) => ({
                ...group,
                id: uid(),
              }));
            }
            const sections = [...r.sections];
            sections.splice(idx + 1, 0, copy as Section);
            return { ...r, updatedAt: now(), sections };
          }),
        }));
        return newSecId;
      },

      updateSection: (id, sectionId, updater) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id
              ? {
                  ...r,
                  updatedAt: now(),
                  sections: r.sections.map((s) => (s.id === sectionId ? updater(s) : s)),
                }
              : r,
          ),
        })),

      updateBasics: (id, fields) =>
        set((state) => ({
          resumes: state.resumes.map((r) => {
            if (r.id !== id) return r;
            return {
              ...r,
              updatedAt: now(),
              sections: r.sections.map((s) =>
                s.type === 'basics'
                  ? { ...s, fields: { ...s.fields, ...fields } }
                  : s,
              ),
            };
          }),
        })),

      updateSectionTitle: (id, sectionId, title) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id
              ? {
                  ...r,
                  updatedAt: now(),
                  sections: r.sections.map((s) =>
                    s.id === sectionId ? { ...s, title } : s,
                  ),
                }
              : r,
          ),
        })),

      updateSectionText: (id, sectionId, text) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id
              ? {
                  ...r,
                  updatedAt: now(),
                  sections: r.sections.map((s) =>
                    s.id === sectionId && s.type === 'summary'
                      ? { ...s, text }
                      : s,
                  ),
                }
              : r,
          ),
        })),

      updateSectionItem: (id, sectionId, itemId, patch) =>
        set((state) => ({
          resumes: state.resumes.map((r) => {
            if (r.id !== id) return r;
            return {
              ...r,
              updatedAt: now(),
              sections: r.sections.map((s) => {
                if (s.id !== sectionId) return s;
                if (
                  s.type === 'experience' ||
                  s.type === 'education' ||
                  s.type === 'projects' ||
                  s.type === 'languages' ||
                  s.type === 'certificates' ||
                  s.type === 'custom'
                ) {
                  return {
                    ...s,
                    items: s.items.map((item) =>
                      item.id === itemId ? ({ ...item, ...patch } as any) : item,
                    ),
                  } as Section;
                }
                if (s.type === 'skills') {
                  return {
                    ...s,
                    groups: s.groups.map((group) =>
                      group.id === itemId ? { ...group, ...patch } : group,
                    ),
                  } as Section;
                }
                return s;
              }),
            };
          }),
        })),

      removeSectionItem: (id, sectionId, itemId) =>
        set((state) => ({
          resumes: state.resumes.map((r) => {
            if (r.id !== id) return r;
            return {
              ...r,
              updatedAt: now(),
              sections: r.sections.map((s) => {
                if (s.id !== sectionId) return s;
                if (
                  s.type === 'experience' ||
                  s.type === 'education' ||
                  s.type === 'projects' ||
                  s.type === 'languages' ||
                  s.type === 'certificates' ||
                  s.type === 'custom'
                ) {
                  return {
                    ...s,
                    items: s.items.filter((item) => item.id !== itemId),
                  } as Section;
                }
                if (s.type === 'skills') {
                  return {
                    ...s,
                    groups: s.groups.filter((group) => group.id !== itemId),
                  } as Section;
                }
                return s;
              }),
            };
          }),
        })),

      duplicateSectionItem: (id, sectionId, itemId) => {
        let newItemId = '';
        set((state) => ({
          resumes: state.resumes.map((r) => {
            if (r.id !== id) return r;
            return {
              ...r,
              updatedAt: now(),
              sections: r.sections.map((s) => {
                if (s.id !== sectionId) return s;
                if (
                  s.type === 'experience' ||
                  s.type === 'education' ||
                  s.type === 'projects' ||
                  s.type === 'languages' ||
                  s.type === 'certificates' ||
                  s.type === 'custom'
                ) {
                  const idx = s.items.findIndex((item) => item.id === itemId);
                  if (idx < 0) return s;
                  newItemId = uid();
                  const copy = { ...structuredClone(s.items[idx]), id: newItemId };
                  const items = [...s.items];
                  items.splice(idx + 1, 0, copy as any);
                  return { ...s, items } as Section;
                }
                if (s.type === 'skills') {
                  const idx = s.groups.findIndex((group) => group.id === itemId);
                  if (idx < 0) return s;
                  newItemId = uid();
                  const copy = { ...structuredClone(s.groups[idx]), id: newItemId };
                  const groups = [...s.groups];
                  groups.splice(idx + 1, 0, copy);
                  return { ...s, groups } as Section;
                }
                return s;
              }),
            };
          }),
        }));
        return newItemId;
      },

      addSectionItem: (id, sectionId, item) =>
        set((state) => ({
          resumes: state.resumes.map((r) => {
            if (r.id !== id) return r;
            return {
              ...r,
              updatedAt: now(),
              sections: r.sections.map((s) => {
                if (s.id !== sectionId) return s;
                if (
                  s.type === 'experience' ||
                  s.type === 'education' ||
                  s.type === 'projects' ||
                  s.type === 'languages' ||
                  s.type === 'certificates' ||
                  s.type === 'custom'
                ) {
                  return { ...s, items: [...s.items, item] } as Section;
                }
                if (s.type === 'skills') {
                  return { ...s, groups: [...s.groups, item] } as Section;
                }
                return s;
              }),
            };
          }),
        })),

      importResume: (resume) =>
        set((state) => ({
          resumes: [...state.resumes, resume],
          activeResumeId: resume.id,
        })),
    }),
    {
      name: 'curri:resumes:v1',
      version: 1,
      partialize: (state) => ({
        resumes: state.resumes,
        activeResumeId: state.activeResumeId,
        seeded: state.seeded,
        commercialSeeded: state.commercialSeeded,
        presetsVersion: state.presetsVersion,
      }),
      onRehydrateStorage: () => (state) => {
        if (state && Array.isArray(state.resumes)) {
          state.resumes = state.resumes.map(repairAndValidateResume);
        }
      },
    },
  ),
);

export function selectResume(resumes: Resume[], id: string | null): Resume | undefined {
  return resumes.find((r) => r.id === id);
}

/**
 * Migración idempotente del estado local. Se llama en cada montaje; si no hay
 * nada que cambiar, no toca el estado.
 * 1) Valida y repara todos los CVs con Zod.
 * 2) Deduplica "Mi CV de ejemplo" (el bug de StrictMode en dev sembraba 2 idénticos).
 * 3) Usuario nuevo → siembra los dos presets (básico + comercial Candela).
 * 4) Usuarios existentes → agrega el preset comercial UNA sola vez (flag
 *    `commercialSeeded`). Si lo borran a propósito, no vuelve a aparecer.
 */
export function ensurePresets() {
  // Bump cuando cambies createSampleResume()/createCommercialSampleResume():
  // los usuarios con el preset viejo guardado lo regeneran al recargar.
  const PRESETS_VERSION = 5;
  const { resumes, activeResumeId, seeded, commercialSeeded, presetsVersion } = useResumeStore.getState();
  
  // Validación y auto-reparación Zod en memoria
  let next: Resume[] = resumes.map(repairAndValidateResume);
  let changed = false;
  let nextCommercialSeeded = commercialSeeded;

  // 1) Regenerar los presets si la versión guardada es vieja.
  if (presetsVersion < PRESETS_VERSION) {
    const sampleIdx = next.findIndex((r) => r.documentName === 'Mi CV de ejemplo');
    if (sampleIdx >= 0) {
      next = [...next.slice(0, sampleIdx), createSampleResume(), ...next.slice(sampleIdx + 1)];
      changed = true;
    }
    const commercialIdx = next.findIndex((r) => r.documentName === 'CV Comercial de ejemplo');
    if (commercialIdx >= 0) {
      next = [...next.slice(0, commercialIdx), createCommercialSampleResume(), ...next.slice(commercialIdx + 1)];
      changed = true;
    }
  }

  // 1b) Safety net: si el comercial guarda datos personales reales (Candela),
  //     se reemplaza por el de datos ficticios. Idempotente.
  {
    const commercialIdx = next.findIndex((r) => r.documentName === 'CV Comercial de ejemplo');
    if (commercialIdx >= 0) {
      const basics = next[commercialIdx].sections.find((s) => s.type === 'basics');
      const email =
        basics && 'fields' in basics ? ((basics.fields as { email?: string }).email ?? '') : '';
      if (email === 'gcande720@gmail.com') {
        next = [...next.slice(0, commercialIdx), createCommercialSampleResume(), ...next.slice(commercialIdx + 1)];
        changed = true;
      }
    }
  }

  // 2) Dedupe: quita el "Mi CV de ejemplo" duplicado por el bug de StrictMode.
  const seen = new Set<string>();
  const deduped: Resume[] = [];
  for (const r of next) {
    if (r.documentName === 'Mi CV de ejemplo' && seen.has('Mi CV de ejemplo')) continue;
    seen.add(r.documentName);
    deduped.push(r);
  }
  if (deduped.length !== next.length) {
    next = deduped;
    changed = true;
  }

  // 3) Usuario nuevo: sembrar los dos presets.
  if (next.length === 0 && !seeded) {
    next = [createSampleResume(), createCommercialSampleResume()];
    nextCommercialSeeded = true;
    changed = true;
  } else if (!seeded && next.length > 0) {
    // 3a) Migración: cuenta con CVs guardados de antes de los presets.
    if (!next.some((r) => r.documentName === 'Mi CV de ejemplo')) {
      next = [...next, createSampleResume()];
      changed = true;
    }
    if (!next.some((r) => r.documentName === 'CV Comercial de ejemplo')) {
      next = [...next, createCommercialSampleResume()];
      nextCommercialSeeded = true;
      changed = true;
    }
  } else if (seeded && !commercialSeeded && !next.some((r) => r.documentName === 'CV Comercial de ejemplo')) {
    // 3b) Migración puntual: el preset de Candela llega a cuentas existentes (una sola vez).
    next = [...next, createCommercialSampleResume()];
    nextCommercialSeeded = true;
    changed = true;
  }

  // Si el comercial ya existe (lo crearon o lo cargaron), dejar de intentar sembrarlo.
  if (next.some((r) => r.documentName === 'CV Comercial de ejemplo')) nextCommercialSeeded = true;

  if (!changed && nextCommercialSeeded === commercialSeeded && next === resumes) return;
  const activeOk = next.some((r) => r.id === activeResumeId);
  useResumeStore.setState({
    resumes: next,
    activeResumeId: activeOk ? activeResumeId : next[0]?.id ?? null,
    seeded: true,
    commercialSeeded: nextCommercialSeeded,
    presetsVersion: PRESETS_VERSION,
  });
}
