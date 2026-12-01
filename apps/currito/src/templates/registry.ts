import type { TemplateId } from '../types/resume';
import type { TemplateCategory, TemplateDefinition } from './types';
import { ModernTemplate } from './designs/ModernTemplate';
import { ClassicTemplate } from './designs/ClassicTemplate';
import { MinimalTemplate } from './designs/MinimalTemplate';
import { ExecutiveTemplate } from './designs/ExecutiveTemplate';
import { CreativeTemplate } from './designs/CreativeTemplate';
import { TechDeveloperTemplate } from './designs/TechDeveloperTemplate';
import { AtsCompactTemplate } from './designs/AtsCompactTemplate';
import { TwoColumnSidebarTemplate } from './designs/TwoColumnSidebarTemplate';
import { EditorialSerifTemplate } from './designs/EditorialSerifTemplate';
import { CatalinaUxTemplate } from './designs/CatalinaUxTemplate';
import { CarlaSalesTemplate } from './designs/CarlaSalesTemplate';
import { HortenciaAuditTemplate } from './designs/HortenciaAuditTemplate';
import { FranciscoCorporateTemplate } from './designs/FranciscoCorporateTemplate';
import { EmiliaRetailTemplate } from './designs/EmiliaRetailTemplate';
import { AndradeMarketingTemplate } from './designs/AndradeMarketingTemplate';
import { JulianaStudentTemplate } from './designs/JulianaStudentTemplate';
import { AlbertoFinanceTemplate } from './designs/AlbertoFinanceTemplate';

export const TEMPLATE_REGISTRY: Record<TemplateId, TemplateDefinition> = {
  modern: {
    id: 'modern',
    name: 'Moderna Visual',
    category: 'ats',
    description: 'Estructura equilibrada, encabezado con foto y líneas de acento sobrias.',
    badge: 'Popular',
    isAtsGuaranteed: true,
    supportedLayouts: ['single-column', 'two-column'],
    component: ModernTemplate,
  },
  classic: {
    id: 'classic',
    name: 'Clásica Tradicional',
    category: 'ats',
    description: 'Encabezado centrado tradicional y divisores horizontales limpios.',
    badge: 'Tradicional',
    isAtsGuaranteed: true,
    supportedLayouts: ['single-column'],
    component: ClassicTemplate,
  },
  minimal: {
    id: 'minimal',
    name: 'Minimalista Esencial',
    category: 'minimal',
    description: 'Estilo tipográfico suizo con espacios generosos y máxima claridad.',
    badge: 'Limpia',
    isAtsGuaranteed: true,
    supportedLayouts: ['single-column', 'two-column'],
    component: MinimalTemplate,
  },
  executive: {
    id: 'executive',
    name: 'Alta Dirección & C-Level',
    category: 'executive',
    description: 'Diseño sobrio y distinguido con doble línea y acentos verticales.',
    badge: 'Directivos',
    isAtsGuaranteed: true,
    supportedLayouts: ['single-column', 'two-column'],
    component: ExecutiveTemplate,
  },
  creative: {
    id: 'creative',
    name: 'Creativa & Portafolio de Autor',
    category: 'creative',
    description: 'Encabezado con bloque de color sólido para perfiles destacados.',
    badge: 'Colorido',
    isAtsGuaranteed: false,
    supportedLayouts: ['single-column', 'two-column'],
    component: CreativeTemplate,
  },
  'tech-developer': {
    id: 'tech-developer',
    name: 'Ingeniería de Software & DevOps',
    category: 'tech',
    description: 'Optimizado para ingenieros de software, DevOps, Data y stack técnico destacado.',
    badge: 'Tech Stack',
    isAtsGuaranteed: true,
    supportedLayouts: ['single-column', 'two-column'],
    component: TechDeveloperTemplate,
  },
  'ats-compact': {
    id: 'ats-compact',
    name: 'ATS Estándar (1 Página)',
    category: 'ats',
    description: 'Máxima densidad y estructura plana 100% garantizada para lectura de parsers.',
    badge: '100% ATS Safe',
    isAtsGuaranteed: true,
    supportedLayouts: ['single-column'],
    component: AtsCompactTemplate,
  },
  'two-column-sidebar': {
    id: 'two-column-sidebar',
    name: 'Dos Columnas Clásica',
    category: 'creative',
    description: 'Barra lateral para contacto y skills con columna ancha para experiencia y proyectos.',
    badge: 'Sidebar',
    isAtsGuaranteed: false,
    supportedLayouts: ['sidebar', 'two-column'],
    component: TwoColumnSidebarTemplate,
  },
  'editorial-serif': {
    id: 'editorial-serif',
    name: 'Editorial Serif & Académica',
    category: 'editorial',
    description: 'Tipografía serif refinada ideal para perfiles legales, académicos y consultoría.',
    badge: 'Elegante',
    isAtsGuaranteed: true,
    supportedLayouts: ['single-column', 'two-column'],
    component: EditorialSerifTemplate,
  },
  'catalina-ux': {
    id: 'catalina-ux',
    name: 'Diseño UX & Producto Digital',
    category: 'creative',
    description: 'Diseño asimétrico con banner cálido, tipografía editorial y viñetas en flecha para perfiles creativos y UX.',
    badge: 'Diseño UX',
    isAtsGuaranteed: false,
    supportedLayouts: ['single-column', 'two-column', 'sidebar'],
    component: CatalinaUxTemplate,
  },
  'carla-sales': {
    id: 'carla-sales',
    name: 'Comercial, Ventas & Atención',
    category: 'creative',
    description: 'Sidebar blush suave con foto circular enmarcada y pastillas de sección redondeadas para ventas y atención.',
    badge: 'Comercial',
    isAtsGuaranteed: false,
    supportedLayouts: ['sidebar', 'two-column'],
    component: CarlaSalesTemplate,
  },
  'hortencia-audit': {
    id: 'hortencia-audit',
    name: 'Contabilidad, Auditoría & Impuestos',
    category: 'executive',
    description: 'Onda lateral lila envolvente a la izquierda con foto y cuerpo amplio para trayectoria contable y tributaria.',
    badge: 'Auditoría',
    isAtsGuaranteed: false,
    supportedLayouts: ['sidebar', 'two-column'],
    component: HortenciaAuditTemplate,
  },
  'francisco-corporate': {
    id: 'francisco-corporate',
    name: 'Dirección Corporativa & Finanzas',
    category: 'executive',
    description: 'Columna lateral Deep Navy con badge azul cielo y estructura ejecutiva sobria para directores y finanzas.',
    badge: 'Ejecutivo Top',
    isAtsGuaranteed: true,
    supportedLayouts: ['sidebar', 'two-column'],
    component: FranciscoCorporateTemplate,
  },
  'emilia-retail': {
    id: 'emilia-retail',
    name: 'Atención al Cliente & Retail',
    category: 'editorial',
    description: 'Fondo cálido sand uniforme, tipografía serif imponente y foto enmarcada para retail y hospitalidad.',
    badge: 'Editorial Warm',
    isAtsGuaranteed: true,
    supportedLayouts: ['single-column', 'two-column'],
    component: EmiliaRetailTemplate,
  },
  'andrade-marketing': {
    id: 'andrade-marketing',
    name: 'Growth & Marketing Digital',
    category: 'tech',
    description: 'Header con nombre bold, foto a la derecha, divisores dobles y balance para marketing digital y growth.',
    badge: 'Marketing Pro',
    isAtsGuaranteed: true,
    supportedLayouts: ['single-column', 'two-column'],
    component: AndradeMarketingTemplate,
  },
  'juliana-student': {
    id: 'juliana-student',
    name: 'Estudiante & Primer Empleo',
    category: 'creative',
    description: 'Columna izquierda gris suave con foto vertical, educación Borcelle, voluntariado y foco en carrera temprana.',
    badge: 'Estudiante',
    isAtsGuaranteed: true,
    supportedLayouts: ['sidebar', 'two-column'],
    component: JulianaStudentTemplate,
  },
  'alberto-finance': {
    id: 'alberto-finance',
    name: 'Asesoría Financiera & M&A',
    category: 'executive',
    description: 'Header superior Deep Navy con foto formal, 2 columnas, herramientas de análisis y trayectoria tributaria.',
    badge: 'Finanzas',
    isAtsGuaranteed: true,
    supportedLayouts: ['sidebar', 'two-column'],
    component: AlbertoFinanceTemplate,
  },
};

export const TEMPLATE_LIST: TemplateDefinition[] = Object.values(TEMPLATE_REGISTRY);

export function getTemplate(id: string): TemplateDefinition | undefined {
  return TEMPLATE_REGISTRY[id as TemplateId];
}

export function getAllTemplates(): TemplateDefinition[] {
  return TEMPLATE_LIST;
}

export function getTemplatesByCategory(category: TemplateCategory): TemplateDefinition[] {
  return TEMPLATE_LIST.filter((tpl) => tpl.category === category);
}

export function getDefaultTemplate(): TemplateDefinition {
  return TEMPLATE_REGISTRY.modern;
}
