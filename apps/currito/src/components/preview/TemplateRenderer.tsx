import type { Resume } from '../../types/resume';
import { getDefaultTemplate, getTemplate } from '../../templates/registry';

export function TemplateRenderer({ resume }: { resume: Resume }) {
  const definition = getTemplate(resume.templateId) ?? getDefaultTemplate();
  const Component = definition.component;
  return <Component resume={resume} />;
}
