import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  CAREER_PRESETS,
  createResumeFromCatalog50,
} from '../data/careerPresets';
import { CATALOG_TEMPLATES_50 } from '../data/templates50';
import { createCommercialSampleResume, createResume, createSampleResume } from '../data/defaults';
import { uid } from '../lib/id';
import type { Resume, Section } from '../types/resume';
import type { CanvasElement, SectionStyleOverride, ThemeConfig } from '../types/theme';

const now = () => new Date().toISOString();
const MAX_HISTORY = 50;

let lastCoalesceKey = '';
let lastCoalesceTime = 0;

function withUndoSnapshot(
  state: ResumeStore,
  id: string,
  transform: (r: Resume) => Resume,
  coalesceKey?: string,
): Partial<ResumeStore> {
  const current = state.resumes.find((r) => r.id === id);
  if (!current) return {};
  const updated = transform(current);
  if (updated === current) return {};

  const ts = Date.now();
  const shouldCoalesce = Boolean(
    coalesceKey && coalesceKey === lastCoalesceKey && ts - lastCoalesceTime < 450,
  );
  lastCoalesceKey = coalesceKey ?? '';
  lastCoalesceTime = ts;

  const prevPast = state.historyPast[id] ?? [];
  const nextPast = shouldCoalesce
    ? prevPast
    : [...prevPast.slice(-(MAX_HISTORY - 1)), structuredClone(current)];

  return {
    resumes: state.resumes.map((r) => (r.id === id ? updated : r)),
    historyPast: { ...state.historyPast, [id]: nextPast },
    historyFuture: { ...state.historyFuture, [id]: [] },
  };
}

interface ResumeStore {
  resumes: Resume[];
  activeResumeId: string | null;
  /** Historial en memoria por CV para Ctrl+Z / Ctrl+Y (no se persiste en localStorage). */
  historyPast: Record<string, Resume[]>;
  historyFuture: Record<string, Resume[]>;
  /** True cuando ya se sembró el CV de ejemplo en la primera visita. */
  seeded: boolean;
  /** True una vez que el preset comercial (Candela) existe/ya se sembró. */
  commercialSeeded: boolean;
  /** Versión de los presets sembrados: si el sample guardado es viejo, se regenera. */
  presetsVersion: number;
  addResume: (name?: string) => string;
  addSampleResume: () => string;
  addCommercialSampleResume: () => string;
  addCareerPresetResume: (presetId: string) => string;
  addCatalog50Resume: (catalogId: number) => string;
  applyCatalog50ToResume: (resumeId: string, catalogId: number) => void;
  duplicateResume: (id: string) => string;
  deleteResume: (id: string) => void;
  setActiveResume: (id: string | null) => void;
  renameResume: (id: string, name: string) => void;
  setTemplate: (id: string, templateId: Resume['templateId']) => void;
  updateTheme: (id: string, updater: (t: ThemeConfig) => ThemeConfig) => void;
  setBasicsPhoto: (id: string, photo: string | null) => void;
  addSection: (id: string, section: Section) => void;
  removeSection: (id: string, sectionId: string) => void;
  toggleSectionVisible: (id: string, sectionId: string) => void;
  renameSection: (id: string, sectionId: string, title: string) => void;
  reorderSections: (id: string, from: number, to: number) => void;
  updateSection: (id: string, sectionId: string, updater: (s: Section) => Section) => void;
  updateSectionStyle: (id: string, sectionId: string, patch: Partial<SectionStyleOverride>) => void;
  resetSectionStyle: (id: string, sectionId: string) => void;
  resetAllSectionStyles: (id: string) => void;
  addFreeElement: (id: string, element: Omit<CanvasElement, 'id'>) => string;
  updateFreeElement: (id: string, elementId: string, patch: Partial<CanvasElement>) => void;
  removeFreeElement: (id: string, elementId: string) => void;
  duplicateFreeElement: (id: string, elementId: string) => string | null;
  changeLayer: (id: string, target: { kind: 'section' | 'element'; id: string }, delta: number) => void;
  undo: (id: string) => boolean;
  redo: (id: string) => boolean;
  importResume: (resume: Resume) => void;
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set, get) => ({
      resumes: [],
      activeResumeId: null,
      historyPast: {},
      historyFuture: {},
      seeded: false,
      commercialSeeded: false,
      presetsVersion: 0,

      addResume: (name) => {
        const resume = createResume(name || 'CV nuevo');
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

      addCareerPresetResume: (presetId) => {
        const meta = CAREER_PRESETS.find((p) => p.id === presetId);
        const resume = meta ? meta.create() : createResume('CV nuevo');
        set((state) => ({
          resumes: [...state.resumes, resume],
          activeResumeId: resume.id,
          seeded: true,
        }));
        return resume.id;
      },

      addCatalog50Resume: (catalogId) => {
        const tpl = CATALOG_TEMPLATES_50.find((t) => t.id === catalogId) ?? CATALOG_TEMPLATES_50[0];
        const resume = createResumeFromCatalog50(tpl);
        set((state) => ({
          resumes: [...state.resumes, resume],
          activeResumeId: resume.id,
          seeded: true,
        }));
        return resume.id;
      },

      applyCatalog50ToResume: (resumeId, catalogId) => {
        const tpl = CATALOG_TEMPLATES_50.find((t) => t.id === catalogId);
        if (!tpl) return;
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === resumeId
              ? {
                  ...r,
                  templateId: 'catalog',
                  updatedAt: now(),
                  theme: {
                    ...r.theme,
                    accentColor: tpl.colors?.accent ?? tpl.accent,
                    primaryColor: tpl.colors?.primary ?? tpl.primary,
                    bgSidebar: tpl.colors?.sidebarBg ?? tpl.bgSidebar,
                    sidebarText: tpl.colors?.sidebarText,
                    mainBg: tpl.colors?.mainBg,
                    mainText: tpl.colors?.mainText,
                    mutedText: tpl.colors?.mutedText,
                    badgeBg: tpl.colors?.badgeBg,
                    badgeText: tpl.colors?.badgeText,
                    photoStyle: tpl.photoStyle,
                    fontHeadingCss: tpl.fontHeading,
                    fontBodyCss: tpl.fontBody,
                    layoutClass: tpl.layoutClass,
                    catalogId: tpl.id,
                  },
                }
              : r,
          ),
        }));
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
        set((state) =>
          withUndoSnapshot(
            state,
            id,
            (r) => ({ ...r, documentName: name, updatedAt: now() }),
            `rename:${id}`,
          ),
        ),

      setTemplate: (id, templateId) =>
        set((state) =>
          withUndoSnapshot(state, id, (r) => ({ ...r, templateId, updatedAt: now() })),
        ),

      updateTheme: (id, updater) =>
        set((state) =>
          withUndoSnapshot(
            state,
            id,
            (r) => ({ ...r, theme: updater(r.theme), updatedAt: now() }),
            `theme:${id}`,
          ),
        ),

      setBasicsPhoto: (id, photo) =>
        set((state) =>
          withUndoSnapshot(state, id, (r) => ({
            ...r,
            updatedAt: now(),
            sections: r.sections.map((s) =>
              s.type === 'basics' ? { ...s, fields: { ...s.fields, photo } } : s,
            ),
          })),
        ),

      addSection: (id, section) =>
        set((state) =>
          withUndoSnapshot(state, id, (r) => ({
            ...r,
            sections: [...r.sections, section],
            updatedAt: now(),
          })),
        ),

      removeSection: (id, sectionId) =>
        set((state) =>
          withUndoSnapshot(state, id, (r) => ({
            ...r,
            sections: r.sections.filter((s) => s.id !== sectionId),
            updatedAt: now(),
          })),
        ),

      toggleSectionVisible: (id, sectionId) =>
        set((state) =>
          withUndoSnapshot(state, id, (r) => ({
            ...r,
            updatedAt: now(),
            sections: r.sections.map((s) =>
              s.id === sectionId ? { ...s, visible: !s.visible } : s,
            ),
          })),
        ),

      renameSection: (id, sectionId, title) =>
        set((state) =>
          withUndoSnapshot(
            state,
            id,
            (r) => ({
              ...r,
              updatedAt: now(),
              sections: r.sections.map((s) => (s.id === sectionId ? { ...s, title } : s)),
            }),
            `sec-title:${sectionId}`,
          ),
        ),

      reorderSections: (id, from, to) =>
        set((state) =>
          withUndoSnapshot(state, id, (r) => {
            const sections = [...r.sections];
            const [moved] = sections.splice(from, 1);
            sections.splice(to, 0, moved);
            return { ...r, updatedAt: now(), sections };
          }),
        ),

      updateSection: (id, sectionId, updater) =>
        set((state) =>
          withUndoSnapshot(
            state,
            id,
            (r) => ({
              ...r,
              updatedAt: now(),
              sections: r.sections.map((s) => (s.id === sectionId ? updater(s) : s)),
            }),
            `sec:${sectionId}`,
          ),
        ),

      updateSectionStyle: (id, sectionId, patch) =>
        set((state) =>
          withUndoSnapshot(
            state,
            id,
            (r) => {
              const prev = r.sectionStyles?.[sectionId] ?? {};
              return {
                ...r,
                updatedAt: now(),
                sectionStyles: {
                  ...(r.sectionStyles ?? {}),
                  [sectionId]: { ...prev, ...patch },
                },
              };
            },
            `sec-style:${sectionId}`,
          ),
        ),

      resetSectionStyle: (id, sectionId) =>
        set((state) =>
          withUndoSnapshot(state, id, (r) => {
            if (!r.sectionStyles) return r;
            const nextStyles = { ...r.sectionStyles };
            delete nextStyles[sectionId];
            return {
              ...r,
              updatedAt: now(),
              sectionStyles: Object.keys(nextStyles).length ? nextStyles : undefined,
            };
          }),
        ),

      resetAllSectionStyles: (id) =>
        set((state) =>
          withUndoSnapshot(state, id, (r) => ({
            ...r,
            updatedAt: now(),
            sectionStyles: undefined,
          })),
        ),

      addFreeElement: (id, element) => {
        const newId = uid();
        set((state) =>
          withUndoSnapshot(state, id, (r) => ({
            ...r,
            updatedAt: now(),
            freeElements: [...(r.freeElements ?? []), { ...element, id: newId }],
          })),
        );
        return newId;
      },

      updateFreeElement: (id, elementId, patch) =>
        set((state) =>
          withUndoSnapshot(
            state,
            id,
            (r) => ({
              ...r,
              updatedAt: now(),
              freeElements: (r.freeElements ?? []).map((el) =>
                el.id === elementId ? { ...el, ...patch } : el,
              ),
            }),
            `el:${elementId}`,
          ),
        ),

      removeFreeElement: (id, elementId) =>
        set((state) =>
          withUndoSnapshot(state, id, (r) => ({
            ...r,
            updatedAt: now(),
            freeElements: (r.freeElements ?? []).filter((el) => el.id !== elementId),
          })),
        ),

      duplicateFreeElement: (id, elementId) => {
        const resume = get().resumes.find((r) => r.id === id);
        const orig = resume?.freeElements?.find((el) => el.id === elementId);
        if (!orig) return null;
        const newId = uid();
        const copy: CanvasElement = {
          ...structuredClone(orig),
          id: newId,
          x: orig.x + 18,
          y: orig.y + 18,
          zIndex: (orig.zIndex ?? 10) + 1,
        };
        set((state) =>
          withUndoSnapshot(state, id, (r) => ({
            ...r,
            updatedAt: now(),
            freeElements: [...(r.freeElements ?? []), copy],
          })),
        );
        return newId;
      },

      changeLayer: (id, target, delta) =>
        set((state) =>
          withUndoSnapshot(state, id, (r) => {
            if (target.kind === 'section') {
              const prev = r.sectionStyles?.[target.id] ?? {};
              const nextZ = Math.max(0, Math.min(99, (prev.zIndex ?? 5) + delta));
              return {
                ...r,
                updatedAt: now(),
                sectionStyles: {
                  ...(r.sectionStyles ?? {}),
                  [target.id]: { ...prev, zIndex: nextZ },
                },
              };
            }
            return {
              ...r,
              updatedAt: now(),
              freeElements: (r.freeElements ?? []).map((el) =>
                el.id === target.id
                  ? { ...el, zIndex: Math.max(0, Math.min(99, (el.zIndex ?? 10) + delta)) }
                  : el,
              ),
            };
          }),
        ),

      undo: (id) => {
        const state = get();
        const past = state.historyPast[id];
        const current = state.resumes.find((r) => r.id === id);
        if (!past?.length || !current) return false;
        const previous = past[past.length - 1];
        const nextPast = past.slice(0, -1);
        const prevFuture = state.historyFuture[id] ?? [];
        lastCoalesceKey = '';
        set({
          resumes: state.resumes.map((r) => (r.id === id ? previous : r)),
          historyPast: { ...state.historyPast, [id]: nextPast },
          historyFuture: {
            ...state.historyFuture,
            [id]: [...prevFuture.slice(-(MAX_HISTORY - 1)), structuredClone(current)],
          },
        });
        return true;
      },

      redo: (id) => {
        const state = get();
        const future = state.historyFuture[id];
        const current = state.resumes.find((r) => r.id === id);
        if (!future?.length || !current) return false;
        const nextResume = future[future.length - 1];
        const nextFuture = future.slice(0, -1);
        const prevPast = state.historyPast[id] ?? [];
        lastCoalesceKey = '';
        set({
          resumes: state.resumes.map((r) => (r.id === id ? nextResume : r)),
          historyPast: {
            ...state.historyPast,
            [id]: [...prevPast.slice(-(MAX_HISTORY - 1)), structuredClone(current)],
          },
          historyFuture: { ...state.historyFuture, [id]: nextFuture },
        });
        return true;
      },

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
    },
  ),
);

export function selectResume(resumes: Resume[], id: string | null): Resume | undefined {
  return resumes.find((r) => r.id === id);
}

/**
 * Migración idempotente del estado local. Se llama en cada montaje; si no hay
 * nada que cambiar, no toca el estado.
 * 1) Deduplica "Mi CV de ejemplo" (el bug de StrictMode en dev sembraba 2 idénticos).
 * 2) Usuario nuevo → siembra los dos presets (básico + comercial Candela).
 * 3) Usuarios existentes → agrega el preset comercial UNA sola vez (flag
 *    `commercialSeeded`). Si lo borran a propósito, no vuelve a aparecer.
 */
export function ensurePresets() {
  // Bump cuando cambies presets del catálogo:
  // v16 corrige concordancia foto/género en presets 24, 29, 30, 31, 34 y en los destacados de careerPresets.
  const PRESETS_VERSION = 16;
  const { resumes, activeResumeId, seeded, commercialSeeded, presetsVersion } = useResumeStore.getState();
  let next: Resume[] = resumes;
  let changed = false;
  let nextCommercialSeeded = commercialSeeded;

  // 1) Migración incremental v11–v15 -> v16:
  //    - Actualiza los presets 41–50 y los 5 del catálogo con corrección de género (24, 29, 30, 31, 34)
  //    - Corrige la foto en los CVs de ejemplo de Julieta Abril Mendoza y Arq. Santiago Morales si tenían foto desfasada
  //    - Nunca elimina ni sobrescribe currículums personales del usuario.
  if (presetsVersion >= 11 && presetsVersion < PRESETS_VERSION) {
    const fixedIds = new Set([24, 29, 30, 31, 34, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50]);
    const targets = CATALOG_TEMPLATES_50.filter((tpl) => fixedIds.has(tpl.id));
    for (const tpl of targets) {
      const candidate = createResumeFromCatalog50(tpl);
      const idx = next.findIndex(
        (r) => r.theme.catalogId === tpl.id || r.documentName === candidate.documentName,
      );
      if (idx >= 0) {
        next = [...next.slice(0, idx), candidate, ...next.slice(idx + 1)];
      } else if (tpl.id >= 41) {
        next = [...next, candidate];
      }
      changed = true;
    }

    // Corregir solo la foto si el usuario ya tenía abiertos los ejemplos destacados de Julieta o Arq. Santiago
    next = next.map((r) => {
      let patched = false;
      const sections = r.sections.map((s) => {
        if (s.type !== 'basics') return s;
        if (s.fields.name === 'Julieta Abril Mendoza' && s.fields.photo === '/avatars/foto_14.jpg') {
          patched = true;
          return { ...s, fields: { ...s.fields, photo: '/avatars/foto_48.jpg' } };
        }
        if (s.fields.name === 'Arq. Santiago Joaquín Morales' && s.fields.photo === '/avatars/foto_11.jpg') {
          patched = true;
          return { ...s, fields: { ...s.fields, photo: '/avatars/foto_40.jpg' } };
        }
        return s;
      });
      if (patched) {
        changed = true;
        return { ...r, sections, updatedAt: now() };
      }
      return r;
    });
  } else if (presetsVersion < 11) {
    // 1a) Usuarios nuevos o versiones antiguas (< 11): sembrar base completa + los 50 presets.
    const sampleIdx = next.findIndex((r) => r.documentName === 'Mi CV de ejemplo');
    if (sampleIdx >= 0) {
      next = [...next.slice(0, sampleIdx), createSampleResume(), ...next.slice(sampleIdx + 1)];
      changed = true;
    } else {
      next = [createSampleResume(), ...next];
      changed = true;
    }
    const commercialIdx = next.findIndex((r) => r.documentName === 'CV Comercial de ejemplo');
    if (commercialIdx >= 0) {
      next = [...next.slice(0, commercialIdx), createCommercialSampleResume(), ...next.slice(commercialIdx + 1)];
      changed = true;
    } else {
      next = [...next, createCommercialSampleResume()];
      changed = true;
    }
    const legacyNames = new Set([
      'CV Programador Full-Stack (Estilo Canva)',
      'CV Académico / Investigador (Normas APA 7)',
      'CV Salud y Enfermería Clínica',
      'CV Marketing Digital & Diseño UX/UI',
      'CV Finanzas, Contabilidad y Administración',
      'CV Ingeniería, Logística y Operaciones',
      'CV Estudiante / Primer Empleo y Pasantías',
      'CV Atención al Público & Asistente (Canva Rose)',
    ]);
    next = next.filter((r) => !legacyNames.has(r.documentName));

    for (const tpl of CATALOG_TEMPLATES_50) {
      const candidate = createResumeFromCatalog50(tpl);
      const idx = next.findIndex(
        (r) => r.theme.catalogId === tpl.id || r.documentName === candidate.documentName,
      );
      if (idx >= 0) {
        next = [...next.slice(0, idx), candidate, ...next.slice(idx + 1)];
      } else {
        next = [...next, candidate];
      }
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

  if (!changed && nextCommercialSeeded === commercialSeeded) return;
  const activeOk = next.some((r) => r.id === activeResumeId);
  useResumeStore.setState({
    resumes: next,
    activeResumeId: activeOk ? activeResumeId : next[0]?.id ?? null,
    seeded: true,
    commercialSeeded: nextCommercialSeeded,
    presetsVersion: PRESETS_VERSION,
  });
}
