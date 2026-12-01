import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { exportPdf } from '../../lib/exportPdf';
import { exportJsonResume, importResumeFile } from '../../lib/exportJson';
import { useResumeStore } from '../../store/resumeStore';
import { useUiStore } from '../../store/uiStore';
import type { Resume } from '../../types/resume';
import { AtsPanel } from '../panels/AtsPanel';
import { ExportJsonModal } from '../panels/ExportJsonModal';
import { SectionsPanel } from '../panels/SectionsPanel';
import { ThemePanel } from '../panels/ThemePanel';
import { TemplateGalleryModal } from '../modals/TemplateGalleryModal';
import { ResumePreview } from '../preview/ResumePreview';
import { CanvasFloatingToolbar } from '../builder/CanvasFloatingToolbar';
import { toast } from '../ui/Toast';

export function Builder({ resume }: { resume: Resume }) {
  const { presetZoom, isCompact } = useDeviceTier();
  const zoom = useUiStore((s) => s.zoom);
  const showThemePanel = useUiStore((s) => s.showThemePanel);
  const showAtsPanel = useUiStore((s) => s.showAtsPanel);
  const showTemplateGallery = useUiStore((s) => s.showTemplateGallery);
  const setShowTemplateGallery = useUiStore((s) => s.setShowTemplateGallery);
  const showPreview = useUiStore((s) => s.showPreviewMobile);
  const setShowPreview = useUiStore((s) => s.setShowPreviewMobile);
  const importResume = useResumeStore((s) => s.importResume);
  const leftRef = useRef<HTMLElement>(null);
  const [flashSections, setFlashSections] = useState(false);
  const [pageOverflow, setPageOverflow] = useState(false);
  const [effectiveZoom, setEffectiveZoom] = useState(presetZoom);
  const [fitZoom, setFitZoom] = useState(presetZoom);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportDialog, setExportDialog] = useState<'none' | 'json'>('none');

  const handleImport = async (file: File) => {
    try {
      const imported = await importResumeFile(file);
      importResume(imported);
      toast.success(`CV "${imported.documentName}" importado correctamente`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No se pudo importar el archivo.');
    }
  };

  const handleExportPdf = () => {
    if (exportingPdf) return;
    setExportingPdf(true);
    exportPdf(resume, {
      onDone: () => setExportingPdf(false),
      onError: () => {
        setExportingPdf(false);
        toast.error('No se pudo abrir el diálogo de impresión.');
      },
    });
  };

  const handleEmptyAction = () => {
    if (isCompact) {
      setShowPreview(false);
      return;
    }
    // Desktop: resaltar el panel de secciones y hacer scroll hasta él.
    setFlashSections(true);
    leftRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => setFlashSections(false), 1600);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        handleExportPdf();
      }
      if (e.key.toLowerCase() === 's') {
        e.preventDefault();
        exportJsonResume(resume);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [resume, exportingPdf]);

  const previewColumn = (
    <section className="builder-right">
      <CanvasFloatingToolbar
        resume={resume}
        effectiveZoom={effectiveZoom}
        fitZoom={fitZoom}
        exportingPdf={exportingPdf}
        onExportPdf={handleExportPdf}
        onOpenJsonModal={() => setExportDialog('json')}
        onImportFile={handleImport}
      />
      <ResumePreview
        resume={resume}
        zoom={zoom}
        presetZoom={presetZoom}
        onOverflowChange={setPageOverflow}
        onEffectiveZoomChange={setEffectiveZoom}
        onFitReady={setFitZoom}
        onEmptyAction={handleEmptyAction}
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
            {showPreview ? <EyeOff size={16} /> : <Eye size={16} />}
            {showPreview ? 'Ocultar vista previa' : 'Ver vista previa'}
          </button>
        </div>
      )}

      {isCompact && showPreview && previewColumn}

      <aside
        ref={leftRef}
        className={`builder-left ${flashSections ? 'builder-left--flash' : ''}`}
      >
        <SectionsPanel resume={resume} />
      </aside>

      {!isCompact && previewColumn}

      {exportDialog === 'json' && <ExportJsonModal resume={resume} onClose={() => setExportDialog('none')} />}

      {/* Modal de Galería Visual de Plantillas */}
      {showTemplateGallery && (
        <TemplateGalleryModal
          resume={resume}
          onClose={() => setShowTemplateGallery(false)}
        />
      )}

      {/* Paneles flotantes Tema / ATS: overlay fijo + backdrop, no dependen del layout */}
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
