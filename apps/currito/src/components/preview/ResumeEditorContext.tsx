import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import { useUiStore } from '../../store/uiStore';
import type { Section } from '../../types/resume';

export interface ResumeEditorContextValue {
  resumeId: string;
  isEditable: boolean;
  activeSectionId: string | null;
  hoveredSectionId: string | null;
  setActiveSectionId: (id: string | null) => void;
  setHoveredSectionId: (id: string | null) => void;
  updateBasics: (fields: Partial<Extract<Section, { type: 'basics' }>['fields']>) => void;
  updateSection: (sectionId: string, updater: (s: Section) => Section) => void;
  updateSectionTitle: (sectionId: string, title: string) => void;
  updateSectionText: (sectionId: string, text: string) => void;
  updateSectionItem: (sectionId: string, itemId: string, patch: Record<string, any>) => void;
  removeSectionItem: (sectionId: string, itemId: string) => void;
  duplicateSectionItem: (sectionId: string, itemId: string) => string;
  addSectionItem: (sectionId: string, item: any) => void;
  duplicateSection: (sectionId: string) => string;
  moveSection: (sectionId: string, direction: 'up' | 'down') => void;
  removeSection: (sectionId: string) => void;
  toggleSectionVisible: (sectionId: string) => void;
}

const noop = () => {};
const noopStr = () => '';

const defaultContext: ResumeEditorContextValue = {
  resumeId: '',
  isEditable: false,
  activeSectionId: null,
  hoveredSectionId: null,
  setActiveSectionId: noop,
  setHoveredSectionId: noop,
  updateBasics: noop,
  updateSection: noop,
  updateSectionTitle: noop,
  updateSectionText: noop,
  updateSectionItem: noop,
  removeSectionItem: noop,
  duplicateSectionItem: noopStr,
  addSectionItem: noop,
  duplicateSection: noopStr,
  moveSection: noop,
  removeSection: noop,
  toggleSectionVisible: noop,
};

export const ResumeEditorContext = createContext<ResumeEditorContextValue>(defaultContext);

export function useResumeEditor() {
  return useContext(ResumeEditorContext);
}

interface ResumeEditorProviderProps {
  resumeId: string;
  isEditable?: boolean;
  children: ReactNode;
}

export function ResumeEditorProvider({
  resumeId,
  isEditable = true,
  children,
}: ResumeEditorProviderProps) {
  const activeSectionId = useUiStore((s) => s.activeSectionId);
  const setActiveSectionId = useUiStore((s) => s.setActiveSectionId);
  const [hoveredSectionId, setHoveredSectionId] = useState<string | null>(null);

  const updateBasicsStore = useResumeStore((s) => s.updateBasics);
  const updateSectionStore = useResumeStore((s) => s.updateSection);
  const updateSectionTitleStore = useResumeStore((s) => s.updateSectionTitle);
  const updateSectionTextStore = useResumeStore((s) => s.updateSectionText);
  const updateSectionItemStore = useResumeStore((s) => s.updateSectionItem);
  const removeSectionItemStore = useResumeStore((s) => s.removeSectionItem);
  const duplicateSectionItemStore = useResumeStore((s) => s.duplicateSectionItem);
  const addSectionItemStore = useResumeStore((s) => s.addSectionItem);
  const duplicateSectionStore = useResumeStore((s) => s.duplicateSection);
  const moveSectionStore = useResumeStore((s) => s.moveSection);
  const removeSectionStore = useResumeStore((s) => s.removeSection);
  const toggleSectionVisibleStore = useResumeStore((s) => s.toggleSectionVisible);

  const value = useMemo<ResumeEditorContextValue>(() => {
    if (!isEditable || !resumeId) {
      return { ...defaultContext, resumeId, isEditable: false };
    }

    return {
      resumeId,
      isEditable: true,
      activeSectionId,
      hoveredSectionId,
      setActiveSectionId,
      setHoveredSectionId,
      updateBasics: (fields) => updateBasicsStore(resumeId, fields),
      updateSection: (secId, updater) => updateSectionStore(resumeId, secId, updater),
      updateSectionTitle: (secId, title) => updateSectionTitleStore(resumeId, secId, title),
      updateSectionText: (secId, text) => updateSectionTextStore(resumeId, secId, text),
      updateSectionItem: (secId, itemId, patch) => updateSectionItemStore(resumeId, secId, itemId, patch),
      removeSectionItem: (secId, itemId) => removeSectionItemStore(resumeId, secId, itemId),
      duplicateSectionItem: (secId, itemId) => duplicateSectionItemStore(resumeId, secId, itemId),
      addSectionItem: (secId, item) => addSectionItemStore(resumeId, secId, item),
      duplicateSection: (secId) => duplicateSectionStore(resumeId, secId),
      moveSection: (secId, dir) => moveSectionStore(resumeId, secId, dir),
      removeSection: (secId) => removeSectionStore(resumeId, secId),
      toggleSectionVisible: (secId) => toggleSectionVisibleStore(resumeId, secId),
    };
  }, [
    resumeId,
    isEditable,
    activeSectionId,
    hoveredSectionId,
    setActiveSectionId,
    setHoveredSectionId,
    updateBasicsStore,
    updateSectionStore,
    updateSectionTitleStore,
    updateSectionTextStore,
    updateSectionItemStore,
    removeSectionItemStore,
    duplicateSectionItemStore,
    addSectionItemStore,
    duplicateSectionStore,
    moveSectionStore,
    removeSectionStore,
    toggleSectionVisibleStore,
  ]);

  return (
    <ResumeEditorContext.Provider value={value}>
      {children}
    </ResumeEditorContext.Provider>
  );
}
