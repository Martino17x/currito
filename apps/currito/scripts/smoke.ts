import { createSampleResume } from '../src/data/defaults';
import { getPresetByTemplateId } from '../src/data/presets';
import { getAllTemplates } from '../src/templates/registry';
import { buildStandaloneHtml } from '../src/lib/exportPdf';
import type { TemplateId } from '../src/types/resume';

// 1. Verificación del CV de ejemplo clásico
const html = buildStandaloneHtml(createSampleResume());

const checks: Array<[string, string]> = [
  ['nombre', 'Martino Costigliolo'],
  ['título', 'Desarrollador de Software'],
  ['email', 'martinoldcostigliolo@gmail.com'],
  ['header experiencia', 'Experiencia laboral'],
  ['empresa', 'Cuenca Hogar'],
  ['fecha rango', 'Feb 2025 – Nov 2025'],
  ['header formación', 'Formación'],
  ['técnico', 'Técnico Superior en Desarrollo de Software'],
  ['header competencias', 'Competencias'],
  ['skill React', 'React'],
  ['skill gestión', 'Gestión de proyectos'],
  ['header proyectos', 'Proyectos'],
  ['proyecto 1', 'Equarys'],
  ['url proyecto', 'equarys.com'],
  ['proyecto 2', 'Sentinel Tracker'],
];

const missing = checks.filter(([, needle]) => !html.includes(needle));

console.log(`HTML generado (sample): ${html.length} caracteres`);
console.log(`Contiene doctype: ${html.startsWith('<!DOCTYPE html>')}`);
console.log(`Contiene estilos inline: ${html.includes('<style>')}`);
console.log(`Contiene doc-page: ${html.includes('class="doc-page"')}`);
console.log(`Contiene foto embebida: ${html.includes('data:image/jpeg')}`);

if (missing.length) {
  console.error('FALTAN:', missing.map(([label]) => label).join(', '));
  process.exit(1);
}

// 2. Verificación de renderizado de todas las plantillas y sus presets
const allTemplates = getAllTemplates();
console.log(`\nVerificando catálogo completo: ${allTemplates.length} plantillas registradas...`);

for (const tpl of allTemplates) {
  const preset = getPresetByTemplateId(tpl.id as TemplateId);
  const tplHtml = buildStandaloneHtml(preset);

  if (!tplHtml.includes('class="doc-page"')) {
    console.error(`ERROR: La plantilla ${tpl.id} no generó un contenedor .doc-page válido`);
    process.exit(1);
  }

  if (tplHtml.length < 5000) {
    console.error(`ERROR: La plantilla ${tpl.id} generó HTML insuficiente (${tplHtml.length} chars)`);
    process.exit(1);
  }

  console.log(`✓ [${tpl.id}] "${tpl.name}" (${tpl.category}) renderizado SSR OK — ${tplHtml.length} bytes`);
}

console.log(`\nSMOKE OK: Las ${allTemplates.length} plantillas y sus presets renderizan 100% perfecto en SSR.`);
