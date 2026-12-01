import { create } from 'zustand';

export type ColorMode = 'light' | 'dark';

const COLOR_MODE_KEY = 'currito:color-mode';

function getInitialColorMode(): ColorMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(COLOR_MODE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore localStorage failures
  }
  return 'dark';
}

export function applyColorMode(mode: ColorMode) {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = mode;
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(COLOR_MODE_KEY, mode);
    } catch {
      // Ignore localStorage failures
    }
  }
}

interface UiState {
  /** Tema de color de la interfaz ('light' | 'dark'). */
  colorMode: ColorMode;
  /** Zoom del preview. `null` = usar el preset por dispositivo (35/60/80%). */
  zoom: number | null;
  activeSectionId: string | null;
  showThemePanel: boolean;
  showAtsPanel: boolean;
  showPreviewMobile: boolean;
  /** Modo edición del preview: click para editar secciones + drag & drop. */
  previewEditMode: boolean;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
  setZoom: (zoom: number) => void;
  setActiveSectionId: (id: string | null) => void;
  setShowThemePanel: (show: boolean) => void;
  setShowAtsPanel: (show: boolean) => void;
  setShowPreviewMobile: (show: boolean) => void;
  setPreviewEditMode: (show: boolean) => void;
}

const initialMode = getInitialColorMode();
applyColorMode(initialMode);

export const useUiStore = create<UiState>((set, get) => ({
  colorMode: initialMode,
  zoom: null,
  activeSectionId: null,
  showThemePanel: false,
  showAtsPanel: false,
  showPreviewMobile: false,
  previewEditMode: false,
  setColorMode: (colorMode) => {
    applyColorMode(colorMode);
    set({ colorMode });
  },
  toggleColorMode: () => {
    const next: ColorMode = get().colorMode === 'dark' ? 'light' : 'dark';
    applyColorMode(next);
    set({ colorMode: next });
  },
  setZoom: (zoom) => set({ zoom }),
  setActiveSectionId: (activeSectionId) => set({ activeSectionId }),
  setShowThemePanel: (showThemePanel) => set({ showThemePanel }),
  setShowAtsPanel: (showAtsPanel) => set({ showAtsPanel }),
  setShowPreviewMobile: (showPreviewMobile) => set({ showPreviewMobile }),
  setPreviewEditMode: (previewEditMode) => set({ previewEditMode }),
}));
