import type { ComponentType } from 'react';
import type { Resume, TemplateId } from '../../types/resume';
import { TemplateAcademic } from '../templates/TemplateAcademic';
import { TemplateCatalog } from '../templates/TemplateCatalog';
import { TemplateClassic } from '../templates/TemplateClassic';
import { TemplateCompact } from '../templates/TemplateCompact';
import { TemplateCreative } from '../templates/TemplateCreative';
import { TemplateExecutive } from '../templates/TemplateExecutive';
import { TemplateMinimal } from '../templates/TemplateMinimal';
import { TemplateModern } from '../templates/TemplateModern';
import { TemplatePastel } from '../templates/TemplatePastel';
import { TemplateSidebar } from '../templates/TemplateSidebar';
import { TemplateSidebarDark } from '../templates/TemplateSidebarDark';
import { TemplateStudent } from '../templates/TemplateStudent';
import { TemplateTech } from '../templates/TemplateTech';
import { TemplateTimeline } from '../templates/TemplateTimeline';
import { CanvasContext, useCanvasContext } from './CanvasContext';
import { FreeElementsLayer } from './FreeElementsLayer';

const TEMPLATES: Record<TemplateId, ComponentType<{ resume: Resume }>> = {
  modern: TemplateModern,
  classic: TemplateClassic,
  minimal: TemplateMinimal,
  executive: TemplateExecutive,
  creative: TemplateCreative,
  sidebar: TemplateSidebar,
  'sidebar-dark': TemplateSidebarDark,
  pastel: TemplatePastel,
  student: TemplateStudent,
  academic: TemplateAcademic,
  tech: TemplateTech,
  timeline: TemplateTimeline,
  compact: TemplateCompact,
  catalog: TemplateCatalog,
};

export function TemplateRenderer({ resume }: { resume: Resume }) {
  const existingCtx = useCanvasContext();
  const Component = TEMPLATES[resume.templateId] ?? TemplateModern;
  const content = (
    <>
      <Component resume={resume} />
      <FreeElementsLayer resume={resume} />
    </>
  );

  // Si ya hay un contexto interactivo (desde ResumePreview), lo reutilizamos.
  // Si se renderiza fuera (PDF, impresión, miniaturas), proveemos contexto solo-lectura
  // para que los sectionStyles (posición, rotación, fuente, tamaño, capas) se conserven fielmente.
  if (existingCtx) {
    return content;
  }

  return (
    <CanvasContext.Provider
      value={{
        resume,
        interactive: false,
        zoom: 1,
        selected: null,
        onSelect: () => {},
      }}
    >
      {content}
    </CanvasContext.Provider>
  );
}
