import { useEffect, useRef, useState } from 'react';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { exportPdf } from '../../lib/exportPdf';
import { exportJsonResume, importResumeFile } from '../../lib/exportJson';
import { useResumeStore } from '../../store/resumeStore';
import { useUiStore } from '../../store/uiStore';
import type { Resume } from '../../types/resume';
import type { CanvasElement } from '../../types/theme';
import { AtsPanel } from '../panels/AtsPanel';
import { ExportJsonModal } from '../panels/ExportJsonModal';
import { SectionsPanel } from '../panels/SectionsPanel';
import { ThemePanel } from '../panels/ThemePanel';
import type { CanvasTarget } from '../preview/CanvasContext';
import { ResumePreview } from '../preview/ResumePreview';
import { ZoomControls } from '../preview/ZoomControls';
import { CloudMediaModal } from '../ui/CloudMediaModal';
import { EyeIcon, EyeOffIcon, PencilIcon, PrinterIcon } from '../ui/icons';

export function Builder({ resume }: { resume: Resume }) {
  const { presetZoom, isCompact } = useDeviceTier();
  const zoom = useUiStore((s) => s.zoom);
  const showThemePanel = useUiStore((s) => s.showThemePanel);
  const showAtsPanel = useUiStore((s) => s.showAtsPanel);
  const showPreview = useUiStore((s) => s.showPreviewMobile);
  const setShowPreview = useUiStore((s) => s.setShowPreviewMobile);
  const previewEditMode = useUiStore((s) => s.previewEditMode);
  const setPreviewEditMode = useUiStore((s) => s.setPreviewEditMode);
  const setActiveSectionId = useUiStore((s) => s.setActiveSectionId);

  const importResume = useResumeStore((s) => s.importResume);
  const updateTheme = useResumeStore((s) => s.updateTheme);
  const addFreeElement = useResumeStore((s) => s.addFreeElement);
  const removeFreeElement = useResumeStore((s) => s.removeFreeElement);
  const duplicateFreeElement = useResumeStore((s) => s.duplicateFreeElement);
  const undo = useResumeStore((s) => s.undo);
  const redo = useResumeStore((s) => s.redo);
  const canUndo = useResumeStore((s) => (s.historyPast[resume.id]?.length ?? 0) > 0);
  const canRedo = useResumeStore((s) => (s.historyFuture[resume.id]?.length ?? 0) > 0);

  const leftRef = useRef<HTMLElement>(null);
  const [flashSections, setFlashSections] = useState(false);
  const [pageOverflow, setPageOverflow] = useState(false);
  const [effectiveZoom, setEffectiveZoom] = useState(presetZoom);
  const [fitZoom, setFitZoom] = useState(presetZoom);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportDialog, setExportDialog] = useState<'none' | 'json'>('none');
  const [cloudImageOpen, setCloudImageOpen] = useState(false);
  const [selectedTarget, setSelectedTarget] = useState<CanvasTarget | null>(null);
  const [clipboardEl, setClipboardEl] = useState<Omit<CanvasElement, 'id'> | null>(null);
  const [shortcutToast, setShortcutToast] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setShortcutToast(msg);
    window.setTimeout(() => {
      setShortcutToast((prev) => (prev === msg ? null : prev));
    }, 1600);
  };

  const handleImport = async (file: File) => {
    try {
      const imported = await importResumeFile(file);
      importResume(imported);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'No se pudo importar el archivo.');
    }
  };

  const handleExportPdf = () => {
    if (exportingPdf) return;
    setExportingPdf(true);
    exportPdf(resume, {
      onDone: () => setExportingPdf(false),
      onError: () => {
        setExportingPdf(false);
        alert('No se pudo abrir el diálogo de impresión.');
      },
    });
  };

  const handleEditSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    if (isCompact) setShowPreview(false);
  };

  const handleEmptyAction = () => {
    if (isCompact) {
      setShowPreview(false);
      return;
    }
    setFlashSections(true);
    leftRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => setFlashSections(false), 1600);
  };

  const adjustDocFontSize = (delta: number) => {
    updateTheme(resume.id, (th) => ({
      ...th,
      baseFontSize: Math.max(7.5, Math.min(20, Math.round((th.baseFontSize + delta) * 2) / 2)),
    }));
  };

  const handleAddText = () => {
    if (!previewEditMode) setPreviewEditMode(true);
    const id = addFreeElement(resume.id, {
      kind: 'text',
      x: 110,
      y: 120,
      width: 240,
      height: 54,
      rotate: 0,
      zIndex: 18,
      opacity: 1,
      text: 'Texto libre — doble clic para editar',
      fontFamily: resume.theme.fontFamily,
      fontSize: 14,
      fontWeight: 600,
      textAlign: 'left',
      color: resume.theme.primaryColor || resume.theme.accentColor || '#1e293b',
      bgColor: 'transparent',
      borderRadius: 6,
    });
    setSelectedTarget({ kind: 'element', id });
  };

  const handleAddShape = () => {
    if (!previewEditMode) setPreviewEditMode(true);
    const id = addFreeElement(resume.id, {
      kind: 'shape',
      x: 80,
      y: 90,
      width: 180,
      height: 110,
      rotate: 0,
      zIndex: 2,
      opacity: 0.25,
      shapeType: 'rounded',
      bgColor: resume.theme.accentColor || '#3b82f6',
      borderRadius: 16,
    });
    setSelectedTarget({ kind: 'element', id });
  };

  const insertImageOnCanvas = (src: string) => {
    if (!previewEditMode) setPreviewEditMode(true);
    const id = addFreeElement(resume.id, {
      kind: 'image',
      x: 520,
      y: 64,
      width: 150,
      height: 150,
      rotate: 0,
      zIndex: 16,
      opacity: 1,
      src,
      objectFit: 'cover',
      shapeType: 'rounded',
      borderRadius: 14,
    });
    setSelectedTarget({ kind: 'element', id });
  };

  // Atajos globales: Ctrl+Z (Deshacer), Ctrl+Y / Ctrl+Shift+Z (Rehacer),
  // Ctrl+C / Ctrl+X / Ctrl+V / Ctrl+D (elementos del lienzo), Ctrl+P (PDF), Ctrl+S (JSON).
  useEffect(() => {
    const isTypingInField = (target: EventTarget | null): boolean => {
      const el = target as HTMLElement | null;
      if (!el) return false;
      const tag = el.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
    };

    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();

      if (key === 'p') {
        e.preventDefault();
        handleExportPdf();
        return;
      }
      if (key === 's') {
        e.preventDefault();
        exportJsonResume(resume);
        showToast('Respaldo JSON descargado');
        return;
      }

      // No interferir con copiar/pegar/deshacer nativo cuando el usuario edita un campo de texto
      if (isTypingInField(e.target)) return;

      if (key === 'z' && !e.shiftKey) {
        e.preventDefault();
        if (undo(resume.id)) showToast('Deshecho (Ctrl+Z)');
        return;
      }
      if (key === 'y' || (key === 'z' && e.shiftKey)) {
        e.preventDefault();
        if (redo(resume.id)) showToast('Rehecho (Ctrl+Y)');
        return;
      }

      // Copiar / Cortar / Pegar / Duplicar elementos libres del lienzo
      if (key === 'c' && selectedTarget?.kind === 'element') {
        const el = resume.freeElements?.find((item) => item.id === selectedTarget.id);
        if (el) {
          e.preventDefault();
          const { id: _ignore, ...rest } = structuredClone(el);
          setClipboardEl(rest);
          showToast('Elemento copiado (Ctrl+C)');
        }
        return;
      }
      if (key === 'x' && selectedTarget?.kind === 'element') {
        const el = resume.freeElements?.find((item) => item.id === selectedTarget.id);
        if (el) {
          e.preventDefault();
          const { id: _ignore, ...rest } = structuredClone(el);
          setClipboardEl(rest);
          removeFreeElement(resume.id, el.id);
          setSelectedTarget(null);
          showToast('Elemento cortado (Ctrl+X)');
        }
        return;
      }
      if (key === 'v' && clipboardEl) {
        e.preventDefault();
        if (!previewEditMode) setPreviewEditMode(true);
        const pastedId = addFreeElement(resume.id, {
          ...structuredClone(clipboardEl),
          x: clipboardEl.x + 22,
          y: clipboardEl.y + 22,
          zIndex: (clipboardEl.zIndex ?? 10) + 1,
        });
        setClipboardEl((prev) => (prev ? { ...prev, x: prev.x + 22, y: prev.y + 22 } : null));
        setSelectedTarget({ kind: 'element', id: pastedId });
        showToast('Elemento pegado (Ctrl+V)');
        return;
      }
      if (key === 'd' && selectedTarget?.kind === 'element') {
        e.preventDefault();
        const copyId = duplicateFreeElement(resume.id, selectedTarget.id);
        if (copyId) {
          setSelectedTarget({ kind: 'element', id: copyId });
          showToast('Elemento duplicado (Ctrl+D)');
        }
      }
    };

    // Ctrl+V con una imagen copiada desde el sistema operativo o navegador -> la pega directo al CV
    const onPaste = (e: ClipboardEvent) => {
      if (isTypingInField(e.target) || cloudImageOpen) return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of Array.from(items)) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            const reader = new FileReader();
            reader.onload = () => {
              if (typeof reader.result === 'string') {
                insertImageOnCanvas(reader.result);
                showToast('Imagen pegada en la hoja (Ctrl+V)');
              }
            };
            reader.readAsDataURL(file);
            return;
          }
        }
      }
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('paste', onPaste);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('paste', onPaste);
    };
  }, [
    resume,
    exportingPdf,
    selectedTarget,
    clipboardEl,
    previewEditMode,
    cloudImageOpen,
    undo,
    redo,
    addFreeElement,
    removeFreeElement,
    duplicateFreeElement,
  ]);

  const previewColumn = (
    <section className="builder-right">
      <div className="preview-toolbar">
        <div className="preview-toolbar-left">
          <div className="undo-redo-group">
            <button
              type="button"
              className="btn-secondary btn-small"
              onClick={() => undo(resume.id)}
              disabled={!canUndo}
              title="Deshacer último cambio (Ctrl+Z)"
              aria-label="Deshacer"
            >
              ↶
            </button>
            <button
              type="button"
              className="btn-secondary btn-small"
              onClick={() => redo(resume.id)}
              disabled={!canRedo}
              title="Rehacer cambio (Ctrl+Y)"
              aria-label="Rehacer"
            >
              ↷
            </button>
          </div>
          <ZoomControls effectiveZoom={effectiveZoom} fitZoom={fitZoom} />
          <div className="font-quick-size" title="Achicar o agrandar texto de todo el CV">
            <button
              type="button"
              className="btn-secondary btn-small"
              onClick={() => adjustDocFontSize(-0.5)}
              aria-label="Achicar texto del CV"
            >
              A−
            </button>
            <span className="font-quick-size__val">{resume.theme.baseFontSize}pt</span>
            <button
              type="button"
              className="btn-secondary btn-small"
              onClick={() => adjustDocFontSize(0.5)}
              aria-label="Agrandar texto del CV"
            >
              A+
            </button>
          </div>
        </div>

        <div className="preview-toolbar-actions">
          <button
            type="button"
            className={`btn-secondary btn-small ${previewEditMode ? 'btn-secondary--active' : ''}`}
            onClick={() => setPreviewEditMode(!previewEditMode)}
            aria-pressed={previewEditMode}
            title="Seleccionar, mover, rotar, cambiar tamaño y superponer secciones o elementos sobre la hoja"
          >
            <PencilIcon width={13} height={13} />
            {previewEditMode ? 'Salir diseño libre' : 'Diseño libre'}
          </button>
          <button
            type="button"
            className="btn-secondary btn-small"
            onClick={handleAddText}
            title="Insertar cuadro de texto libre superponible"
          >
            + Texto
          </button>
          <button
            type="button"
            className="btn-secondary btn-small"
            onClick={() => setCloudImageOpen(true)}
            title="Insertar imagen desde tu equipo, Google Drive, Dropbox o OneDrive"
          >
            + Imagen
          </button>
          <button
            type="button"
            className="btn-secondary btn-small"
            onClick={handleAddShape}
            title="Insertar bloque o forma de color"
          >
            + Forma
          </button>
          <button
            type="button"
            className="btn-primary btn-small"
            data-tour="export-pdf-btn"
            onClick={handleExportPdf}
            disabled={exportingPdf}
            title="Imprimir / Exportar PDF (Ctrl+P)"
          >
            <PrinterIcon width={14} height={14} />
            Imprimir
          </button>
          <button
            type="button"
            className="btn-secondary btn-small"
            onClick={handleExportPdf}
            disabled={exportingPdf}
          >
            {exportingPdf ? 'Preparando…' : 'PDF'}
          </button>
          <button type="button" className="btn-secondary btn-small" onClick={() => setExportDialog('json')}>
            JSON
          </button>
          <button type="button" className="btn-secondary btn-small" onClick={() => fileRef.current?.click()}>
            Importar
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handleImport(file);
              e.target.value = '';
            }}
          />
        </div>
      </div>

      {shortcutToast && (
        <div className="shortcut-toast" role="status">
          {shortcutToast}
        </div>
      )}

      <ResumePreview
        resume={resume}
        zoom={zoom}
        presetZoom={presetZoom}
        onOverflowChange={setPageOverflow}
        onEffectiveZoomChange={setEffectiveZoom}
        onFitReady={setFitZoom}
        editMode={previewEditMode}
        onEditSection={handleEditSection}
        onEmptyAction={handleEmptyAction}
        selectedTarget={selectedTarget}
        onSelectTarget={setSelectedTarget}
        onAddText={handleAddText}
        onAddImage={() => setCloudImageOpen(true)}
        onAddShape={handleAddShape}
      />
    </section>
  );

  return (
    <div className="builder">
      {isCompact && (
        <div className="builder-mobile-bar">
          <button
            type="button"
            className={`btn ${showPreview ? 'btn-secondary' : 'btn-primary'}`}
            onClick={() => setShowPreview(!showPreview)}
            aria-pressed={showPreview}
          >
            {showPreview ? <EyeOffIcon /> : <EyeIcon />}
            {showPreview ? 'Ocultar vista previa' : 'Ver vista previa'}
          </button>
        </div>
      )}

      {isCompact && showPreview && previewColumn}

      <aside
        ref={leftRef}
        data-tour="sections-panel"
        className={`builder-left ${flashSections ? 'builder-left--flash' : ''}`}
      >
        <SectionsPanel resume={resume} />
      </aside>

      {!isCompact && previewColumn}

      {exportDialog === 'json' && <ExportJsonModal resume={resume} onClose={() => setExportDialog('none')} />}

      <CloudMediaModal
        open={cloudImageOpen}
        title="Insertar imagen en el CV (Local o Nube)"
        onSelectImage={insertImageOnCanvas}
        onClose={() => setCloudImageOpen(false)}
      />

      {(showThemePanel || showAtsPanel) && (
        <div
          className="drawer-backdrop"
          onClick={() => {
            useUiStore.setState({ showThemePanel: false, showAtsPanel: false });
          }}
          aria-hidden="true"
        />
      )}
      {showThemePanel && <ThemePanel resume={resume} />}
      {showAtsPanel && <AtsPanel resume={resume} pageOverflow={pageOverflow} />}
    </div>
  );
}
