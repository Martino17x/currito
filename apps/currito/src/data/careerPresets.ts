import { uid } from '../lib/id';
import { SAMPLE_PHOTO_DATA_URL } from './samplePhoto';
import { DEFAULT_THEME } from './defaults';
import { PERSONAS_50, PHOTO_PROFILES, type CatalogTemplateConfig } from './templates50';
import type {
  DateRef,
  Resume,
  TemplateId,
} from '../types/resume';

const now = () => new Date().toISOString();
const d = (year: number, month?: number): DateRef => ({ year, month });

export interface CareerPresetMeta {
  id: string;
  title: string;
  category: string;
  role: string;
  templateId: TemplateId;
  accentColor: string;
  description: string;
  create: () => Resume;
}

/**
 * 1) Preset Programación & Desarrollo de Software
 */
export function createCanvaDevPreset(): Resume {
  return {
    id: uid(),
    documentName: 'Programación y Desarrollo de Software',
    updatedAt: now(),
    templateId: 'sidebar',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#3b5bdb',
      fontFamily: 'montserrat',
      baseFontSize: 10,
      headingScale: 1.2,
      spacing: 'compact',
      headerStyle: 'simple',
      nameUppercase: false,
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Bruno Ignacio Álvarez',
          label: 'Programador Full-Stack',
          email: 'bruno.alvarez.dev@email.com',
          phone: '3549-550192',
          location: 'Cruz del Eje, Córdoba',
          linkedin: 'linkedin.com/in/bruno-alvarez-dev',
          website: 'github.com/brunoalvarez-dev',
          photo: SAMPLE_PHOTO_DATA_URL,
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Perfil profesional',
        visible: true,
        text:
          'Estudiante avanzado de Tecnicatura en Desarrollo de Software. Persona responsable, ordenada y enfocada en construir aplicaciones web full-stack seguras y escalables. Buscando oportunidades laborales con disponibilidad horaria completa.',
      },
      {
        id: uid(),
        type: 'experience',
        title: 'Experiencia laboral',
        visible: true,
        items: [
          {
            id: uid(),
            position: 'Cajero, Repositor y Atención al Cliente',
            company: 'Supermercados Mariano Max',
            location: 'Córdoba',
            start: d(2024, 3),
            end: null,
            current: true,
            summary: '',
            highlights: [
              'Operación de línea de cajas, facturación y arqueo diario con alta precisión.',
              'Control de stock, reposición en salón y aplicación de normas de manipulación de alimentos.',
            ],
          },
          {
            id: uid(),
            position: 'Secretario de Estudio Jurídico',
            company: 'Estudio Jurídico Integral',
            location: 'Cruz del Eje',
            start: d(2022, 4),
            end: d(2023, 12),
            current: false,
            summary: '',
            highlights: [
              'Gestión de avisos de juicios y seguimiento sistemático del estado de demandas.',
              'Relevamiento territorial y diligenciamiento de trámites administrativos y judiciales.',
            ],
          },
          {
            id: uid(),
            position: 'Encargado de Atención y Caja',
            company: 'Casa de Comidas San Ceferino',
            location: 'Cruz del Eje',
            start: d(2021, 1),
            end: d(2022, 3),
            current: false,
            summary: '',
            highlights: [
              'Atención directa al cliente, gestión de caja y control de insumos operativos del local.',
            ],
          },
        ],
      },
      {
        id: uid(),
        type: 'projects',
        title: 'Proyectos desarrollados como programador',
        visible: true,
        items: [
          {
            id: uid(),
            name: 'NovaDent — Sistema Odontológico Integral',
            url: 'https://novadent-six.vercel.app/',
            start: d(2025),
            end: null,
            current: false,
            summary:
              'Plataforma web full-stack para digitalizar la gestión clínica y administrativa de consultorios. Incluye odontograma interactivo (estándar FDI) con firma digital, turnos en tiempo real y copiloto clínico con IA.',
            highlights: [
              'Tecnologías: Java 17, Spring Boot 3, MySQL, React 19, TypeScript y Tailwind CSS.',
            ],
          },
          {
            id: uid(),
            name: 'Luvia — Ecosistema de Salud Unificado',
            url: 'https://esuluvia.vercel.app/',
            start: d(2025),
            end: null,
            current: false,
            summary:
              'Plataforma full-stack de gestión sanitaria municipal/regional con turnero online, salas de espera Kanban con llamado por voz (Web Speech API), historia clínica CIE-10, recetas con firma hash y seguridad JWT + 2FA.',
            highlights: [
              'Tecnologías: Java 21, Spring Boot 3, Spring Security 6, MySQL, Hibernate/JPA, React 19, TypeScript y Flyway.',
            ],
          },
        ],
      },
      {
        id: uid(),
        type: 'education',
        title: 'Educación',
        visible: true,
        items: [
          {
            id: uid(),
            degree: 'Tecnicatura Universitaria en Desarrollo de Software',
            institution: 'Universidad Provincial de Córdoba (UPC)',
            start: d(2024),
            end: null,
            current: true,
            description: 'En curso.',
          },
          {
            id: uid(),
            degree: 'Técnico Universitario en Informática',
            institution: 'Universidad Nacional de La Rioja (UNLaR)',
            start: d(2023),
            end: null,
            current: true,
            description: 'En curso.',
          },
        ],
      },
      {
        id: uid(),
        type: 'certificates',
        title: 'Cursos',
        visible: true,
        items: [
          {
            id: uid(),
            name: 'Seminario de Capacitación Financiera y Métodos de Estudio',
            issuer: 'Formación Continua',
            date: '2024-06',
          },
          {
            id: uid(),
            name: 'Carnet de Manipulador de Alimentos',
            issuer: ' Bromatología Provincial',
            date: '2024-02',
          },
        ],
      },
      {
        id: uid(),
        type: 'skills',
        title: 'Conocimientos',
        visible: true,
        groups: [
          {
            id: uid(),
            name: 'Stack Técnico',
            keywords: ['Java 17/21', 'Spring Boot 3', 'React 19', 'TypeScript', 'MySQL', 'Tailwind CSS'],
          },
          {
            id: uid(),
            name: 'Herramientas',
            keywords: ['Git', 'Flyway', 'Ofimática avanzada', 'Gestión de caja'],
          },
        ],
      },
    ],
  };
}

/**
 * 2) Preset Docencia, Investigación & Normas APA 7.ª edición
 */
export function createAcademicApaPreset(): Resume {
  return {
    id: uid(),
    documentName: 'Docencia e Investigación Científica (APA 7)',
    updatedAt: now(),
    templateId: 'academic',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#1e3a8a',
      fontFamily: 'times',
      baseFontSize: 11,
      headingScale: 1.25,
      spacing: 'comfortable',
      headerStyle: 'underline',
      nameUppercase: false,
      contactLabels: true,
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Dra. Elena Sofía Castellanos',
          label: 'Investigadora Adjunta · Docente Universitaria en Ciencias de la Educación',
          email: 'e.castellanos@universidad.edu.ar',
          phone: '+54 11 4890-2211',
          location: 'Ciudad Autónoma de Buenos Aires, Argentina',
          linkedin: 'orcid.org/0000-0002-8493-1120',
          website: 'scholar.google.com/elena-castellanos',
          photo: '/avatars/foto_17.jpg',
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Resumen profesional',
        visible: true,
        text:
          'Doctora en Ciencias de la Educación con más de 9 años de trayectoria en investigación sobre tecnologías educativas, alfabetización digital y evaluación de aprendizajes en educación superior. Directora de proyectos acreditados y autora de publicaciones indexadas bajo estándar APA 7.ª edición.',
      },
      {
        id: uid(),
        type: 'education',
        title: 'Formación académica',
        visible: true,
        items: [
          {
            id: uid(),
            degree: 'Doctorado en Ciencias de la Educación (Calificación: Sobresaliente Cum Laude)',
            institution: 'Universidad de Buenos Aires (UBA)',
            location: 'Buenos Aires',
            start: d(2018, 3),
            end: d(2022, 11),
            current: false,
            description:
              'Tesis doctoral: Evaluación formativa mediada por entornos adaptativos en carreras STEM.',
          },
          {
            id: uid(),
            degree: 'Licenciatura en Ciencias de la Educación',
            institution: 'Universidad Nacional de Córdoba (UNC)',
            location: 'Córdoba',
            start: d(2012, 3),
            end: d(2017, 12),
            current: false,
            description: 'Promedio general: 9.18 / 10. Diploma de Honor.',
          },
        ],
      },
      {
        id: uid(),
        type: 'experience',
        title: 'Experiencia laboral',
        visible: true,
        items: [
          {
            id: uid(),
            position: 'Profesora Adjunta Ordinaria — Cátedra de Tecnología Educativa',
            company: 'Facultad de Filosofía y Letras, UBA',
            location: 'Buenos Aires',
            start: d(2021, 3),
            end: null,
            current: true,
            summary: '',
            highlights: [
              'Coordinación académica de seminarios de grado y posgrado para más de 240 estudiantes anuales.',
              'Dirección de 6 tesistas de maestría y 4 becarios doctorales CONICET.',
            ],
          },
          {
            id: uid(),
            position: 'Investigadora Postdoctoral en Innovación Pedagógica',
            company: 'Consejo Nacional de Investigaciones Científicas y Técnicas (CONICET)',
            location: 'Buenos Aires',
            start: d(2022, 4),
            end: d(2025, 3),
            current: false,
            summary: '',
            highlights: [
              'Diseño metodológico longitudinal mixto en 14 universidades públicas latinoamericanas.',
            ],
          },
        ],
      },
      {
        id: uid(),
        type: 'projects',
        title: 'Proyectos',
        visible: true,
        items: [
          {
            id: uid(),
            name: 'Publicación APA 7 — Revista Iberoamericana de Educación Superior',
            url: 'https://doi.org/10.22201/iisue.20072872e',
            start: d(2025, 4),
            end: null,
            current: false,
            summary:
              'Castellanos, E. S., & Méndez, R. A. (2025). Retroalimentación automatizada e inteligencia artificial generativa en aulas universitarias: Un estudio cuasi-experimental. Revista Iberoamericana de Educación Superior, 16(45), 44–68.',
            highlights: [],
          },
          {
            id: uid(),
            name: 'Publicación APA 7 — Computers & Education Journal',
            url: 'https://doi.org/10.1016/j.compedu.2024',
            start: d(2024, 9),
            end: null,
            current: false,
            summary:
              'Castellanos, E. S. (2024). Self-regulated learning pathways in hybrid university cohorts. Computers & Education, 210, Artículo 104982.',
            highlights: [],
          },
        ],
      },
      {
        id: uid(),
        type: 'languages',
        title: 'Idiomas',
        visible: true,
        items: [
          { id: uid(), language: 'Español', level: 'Nativo' },
          { id: uid(), language: 'Inglés Académico', level: 'C2 (IELTS 8.5)' },
          { id: uid(), language: 'Portugués', level: 'B2 (CELPE-Bras)' },
        ],
      },
    ],
  };
}

/**
 * 3) Preset Medicina, Enfermería y Salud Hospitalaria
 */
export function createHealthcarePreset(): Resume {
  return {
    id: uid(),
    documentName: 'Medicina, Enfermería y Salud Clínica',
    updatedAt: now(),
    templateId: 'sidebar-dark',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#0f766e',
      fontFamily: 'poppins',
      baseFontSize: 10,
      headingScale: 1.22,
      spacing: 'compact',
      headerStyle: 'underline',
      nameUppercase: true,
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Lic. Lucía Belén Pereyra',
          label: 'Licenciada en Enfermería · Especialista en Cuidados Críticos (UTI)',
          email: 'lucia.pereyra.salud@email.com',
          phone: '+54 351 678-9043',
          location: 'Córdoba Capital, Argentina',
          linkedin: 'linkedin.com/in/luciapereyra-salud',
          website: 'M.P. 18.492',
          photo: '/avatars/foto_15.jpg',
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Perfil profesional',
        visible: true,
        text:
          'Licenciada en Enfermería con matrícula profesional activa y 6 años de experiencia en Unidades de Terapia Intensiva (UTI), Guardia Central y Triage hospitalario. Sólido manejo de soporte vital avanzado, farmacología crítica, historia clínica electrónica (HIS) y protocolos de bioseguridad centrados en el paciente.',
      },
      {
        id: uid(),
        type: 'experience',
        title: 'Experiencia laboral',
        visible: true,
        items: [
          {
            id: uid(),
            position: 'Enfermera de Unidad de Terapia Intensiva Adultos',
            company: 'Hospital Privado Universitario de Córdoba',
            location: 'Córdoba',
            start: d(2022, 6),
            end: null,
            current: true,
            summary: '',
            highlights: [
              'Monitoreo hemodinámico invasivo y asistencia en asistencia respiratoria mecánica (ARM) para camas críticas.',
              'Reducción del 22% en infecciones asociadas a catéter mediante auditoría de protocolos de antisepsia.',
              'Capacitación e inducción clínica de nuevos ingresantes al servicio de cuidados críticos.',
            ],
          },
          {
            id: uid(),
            position: 'Enfermera de Guardia de Emergencias y Triage',
            company: 'Sanatorio Allende',
            location: 'Córdoba',
            start: d(2019, 8),
            end: d(2022, 5),
            current: false,
            summary: '',
            highlights: [
              'Clasificación rápida de pacientes bajo sistema de Triage Manchester en guardia de alta complejidad.',
              'Administración segura de medicación de urgencia, canalización venosa periférica y asistencia en shockroom.',
            ],
          },
        ],
      },
      {
        id: uid(),
        type: 'education',
        title: 'Educación',
        visible: true,
        items: [
          {
            id: uid(),
            degree: 'Licenciatura en Enfermería',
            institution: 'Escuela de Enfermería — Universidad Nacional de Córdoba (UNC)',
            start: d(2015, 3),
            end: d(2019, 11),
            current: false,
            description: 'Matrícula Profesional Provincial N.º 18.492.',
          },
        ],
      },
      {
        id: uid(),
        type: 'certificates',
        title: 'Certificaciones',
        visible: true,
        items: [
          {
            id: uid(),
            name: 'ACLS — Soporte Vital Cardiovascular Avanzado',
            issuer: 'American Heart Association (AHA)',
            date: '2025-03',
          },
          {
            id: uid(),
            name: 'PHTLS — Soporte Vital de Trauma Prehospitalario',
            issuer: 'NAEMT',
            date: '2024-08',
          },
        ],
      },
      {
        id: uid(),
        type: 'skills',
        title: 'Competencias',
        visible: true,
        groups: [
          {
            id: uid(),
            name: 'Práctica Clínica',
            keywords: ['Monitoreo multiparamétrico', 'Manejo de vía aérea y ARM', 'Triage Manchester', 'RCP Avanzado'],
          },
          {
            id: uid(),
            name: 'Gestión Sanitaria',
            keywords: ['Historia Clínica Electrónica', 'Codificación CIE-10', 'Farmacovigilancia', 'Bioseguridad'],
          },
        ],
      },
    ],
  };
}

/**
 * 4) Preset Diseño UX/UI, Marketing Digital & Comunicación
 */
export function createMarketingCreativePreset(): Resume {
  return {
    id: uid(),
    documentName: 'Marketing Digital y Diseño UX/UI',
    updatedAt: now(),
    templateId: 'pastel',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#9333ea',
      fontFamily: 'poppins',
      baseFontSize: 10,
      headingScale: 1.25,
      spacing: 'compact',
      headerStyle: 'simple',
      nameUppercase: false,
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Camila Soler',
          label: 'Especialista en Marketing Digital & Diseño UX/UI',
          email: 'camila.soler.ux@email.com',
          phone: '+54 11 5621-9980',
          location: 'Palermo, Buenos Aires',
          linkedin: 'linkedin.com/in/camilasoler-growth',
          website: 'behance.net/camilasoler',
          photo: '/avatars/foto_03.jpg',
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Perfil profesional',
        visible: true,
        text:
          'Especialista en Growth Marketing y Diseño de Producto con 5 años impulsando adquisición, conversión (CRO) y retención en startups SaaS e e-commerce. Combino diseño en Figma, experimentación A/B y pauta performance (Meta & Google Ads) orientada a métricas de negocio (CAC, LTV, ROAS).',
      },
      {
        id: uid(),
        type: 'experience',
        title: 'Experiencia laboral',
        visible: true,
        items: [
          {
            id: uid(),
            position: 'Growth & Digital Marketing Lead',
            company: 'NubePay Fintech',
            location: 'Buenos Aires',
            start: d(2023, 2),
            end: null,
            current: true,
            summary: '',
            highlights: [
              'Escalé la adquisición mensual de usuarios pagos en un +140% manteniendo un ROAS promedio de 4.2x.',
              'Rediseñé el flujo de onboarding en Figma junto a producto, elevando la tasa de activación del 31% al 54%.',
              'Implementé automatizaciones de lifecycle y CRM en HubSpot con segmentación conductual.',
            ],
          },
          {
            id: uid(),
            position: 'UX/UI & Performance Designer',
            company: 'Agencia Vértice Digital',
            location: 'Remoto',
            start: d(2020, 7),
            end: d(2023, 1),
            current: false,
            summary: '',
            highlights: [
              'Diseñé más de 35 landing pages de alta conversión en Figma, Astro y Webflow para clientes de LATAM.',
              'Ejecuté tests A/B continuos en titulares, formularios y CTAs logrando mejoras promedio de +28% en CVR.',
            ],
          },
        ],
      },
      {
        id: uid(),
        type: 'education',
        title: 'Educación',
        visible: true,
        items: [
          {
            id: uid(),
            degree: 'Licenciatura en Publicidad y Comunicación Digital',
            institution: 'Universidad de Palermo (UP)',
            start: d(2017, 3),
            end: d(2021, 12),
            current: false,
            description: '',
          },
        ],
      },
      {
        id: uid(),
        type: 'skills',
        title: 'Habilidades',
        visible: true,
        groups: [
          {
            id: uid(),
            name: 'Diseño & Producto',
            keywords: ['Figma', 'Design Systems', 'Prototipado interactivo', 'UX Research', 'CRO & A/B Testing'],
          },
          {
            id: uid(),
            name: 'Growth & Analytics',
            keywords: ['GA4', 'Meta Ads', 'Google Ads', 'HubSpot CRM', 'SEO Técnico', 'Looker Studio'],
          },
        ],
      },
      {
        id: uid(),
        type: 'languages',
        title: 'Idiomas',
        visible: true,
        items: [
          { id: uid(), language: 'Español', level: 'Nativo' },
          { id: uid(), language: 'Inglés', level: 'C1 Avanzado' },
        ],
      },
    ],
  };
}

/**
 * 5) Preset Contabilidad, Finanzas & Administración Corporativa
 */
export function createFinanceExecutivePreset(): Resume {
  return {
    id: uid(),
    documentName: 'Contabilidad, Finanzas y Administración',
    updatedAt: now(),
    templateId: 'sidebar-dark',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#1e3a8a',
      fontFamily: 'raleway',
      baseFontSize: 10,
      headingScale: 1.22,
      spacing: 'compact',
      headerStyle: 'underline',
      nameUppercase: true,
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Cr. Mateo Nicolás Ferreyra',
          label: 'Contador Público · Analista Senior de Planeamiento Financiero (FP&A)',
          email: 'mateo.ferreyra.fpa@email.com',
          phone: '+54 341 540-8812',
          location: 'Rosario, Santa Fe, Argentina',
          linkedin: 'linkedin.com/in/mateoferreyra-fpa',
          website: '',
          photo: '/avatars/foto_20.jpg',
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Resumen profesional',
        visible: true,
        text:
          'Contador Público con 7 años de experiencia en planeamiento financiero (FP&A), control presupuestario, auditoría contable y reporting gerencial. Especialista en automatización de tableros en Power BI, modelado financiero en Excel avanzado y gestión en SAP FI/CO.',
      },
      {
        id: uid(),
        type: 'experience',
        title: 'Experiencia laboral',
        visible: true,
        items: [
          {
            id: uid(),
            position: 'Analista Senior de Planeamiento y Control de Gestión (FP&A)',
            company: 'Grupo Agroindustrial del Litoral S.A.',
            location: 'Rosario',
            start: d(2022, 4),
            end: null,
            current: true,
            summary: '',
            highlights: [
              'Elaboración del presupuesto anual (USD 45M), rolling forecast mensual y análisis de desvíos por unidad de negocio.',
              'Automatización del reporting ejecutivo en Power BI y SQL, reduciendo los tiempos de cierre mensual de 7 a 2 días.',
              'Evaluación financiera de proyectos de inversión (VAN, TIR, Payback) y optimización de capital de trabajo.',
            ],
          },
          {
            id: uid(),
            position: 'Analista Contable e Impositivo Semi-Senior',
            company: 'Estudio Contable & Auditoría BDO Asociados',
            location: 'Rosario',
            start: d(2019, 2),
            end: d(2022, 3),
            current: false,
            summary: '',
            highlights: [
              'Confección de estados contables ajustados por inflación (RT 6), conciliaciones bancarias y auditoría externa.',
              'Liquidación de impuestos nacionales y provinciales (IVA, Ganancias, Ingresos Brutos, Convenio Multilateral).',
            ],
          },
        ],
      },
      {
        id: uid(),
        type: 'education',
        title: 'Educación',
        visible: true,
        items: [
          {
            id: uid(),
            degree: 'Contador Público Nacional',
            institution: 'Universidad Nacional de Rosario (UNR)',
            start: d(2014, 3),
            end: d(2019, 7),
            current: false,
            description: 'Matriculado en CPCE Santa Fe.',
          },
          {
            id: uid(),
            degree: 'Posgrado en Finanzas Corporativas y Mercado de Capitales',
            institution: 'Universidad Austral',
            start: d(2022, 4),
            end: d(2022, 12),
            current: false,
            description: '',
          },
        ],
      },
      {
        id: uid(),
        type: 'skills',
        title: 'Competencias',
        visible: true,
        groups: [
          {
            id: uid(),
            name: 'Sistemas & BI',
            keywords: ['SAP FI/CO', 'Power BI (DAX)', 'Excel Avanzado / Macros VBA', 'SQL', 'Tango Gestión'],
          },
          {
            id: uid(),
            name: 'Finanzas & Contabilidad',
            keywords: ['Budgeting & Forecasting', 'Flujo de Caja (Cash Flow)', 'Normas NIIF / IFRS', 'Control de Costos'],
          },
        ],
      },
    ],
  };
}

/**
 * 6) Preset Arquitectura, Ingeniería Civil & Dirección de Obra
 */
export function createEngineeringOpsPreset(): Resume {
  return {
    id: uid(),
    documentName: 'Arquitectura, Urbanismo y Dirección de Obra',
    updatedAt: now(),
    templateId: 'sidebar',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#b45309',
      fontFamily: 'raleway',
      baseFontSize: 10,
      headingScale: 1.2,
      spacing: 'compact',
      headerStyle: 'underline',
      nameUppercase: true,
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Arq. Santiago Joaquín Morales',
          label: 'Arquitecto Proyectista · Director de Obra & Modelado BIM',
          email: 'santiago.morales.arq@email.com',
          phone: '+54 261 493-7710',
          location: 'Mendoza, Argentina',
          linkedin: 'linkedin.com/in/santiagomorales-arq',
          website: 'behance.net/santiagomorales-arq',
          photo: '/avatars/foto_40.jpg',
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Perfil profesional',
        visible: true,
        text:
          'Arquitecto con 8 años de experiencia en diseño arquitectónico residencial y comercial, dirección ejecutiva de obra y coordinación BIM (Revit / ArchiCAD). Especialista en optimización de cómputos y presupuestos, eficiencia energética y liderazgo de cuadrillas en obra.',
      },
      {
        id: uid(),
        type: 'experience',
        title: 'Experiencia laboral',
        visible: true,
        items: [
          {
            id: uid(),
            position: 'Arquitecto Senior y Director de Obra',
            company: 'Estudio Andino Arquitectura & Desarrollos',
            location: 'Mendoza',
            start: d(2021, 5),
            end: null,
            current: true,
            summary: '',
            highlights: [
              'Dirección técnica y coordinación BIM de más de 18.000 m² en complejos residenciales y locales comerciales.',
              'Reducción de desvíos presupuestarios en un 16% mediante control de certificaciones de avance y pliegos técnicos.',
              'Supervisión en obra de contratistas, instalaciones sanitarias/eléctricas y cumplimiento de normas municipales.',
            ],
          },
          {
            id: uid(),
            position: 'Arquitecto Proyectista y Documentación Ejecutiva',
            company: 'Constructora Cuyana S.A.',
            location: 'Mendoza',
            start: d(2018, 3),
            end: d(2021, 4),
            current: false,
            summary: '',
            highlights: [
              'Confección de legajos ejecutivos, planos municipales, detalles constructivos y renders fotorrealistas en Lumion/V-Ray.',
              'Coordinación de un equipo de 12 dibujantes técnicos y jefes de frente de obra.',
            ],
          },
        ],
      },
      {
        id: uid(),
        type: 'education',
        title: 'Educación',
        visible: true,
        items: [
          {
            id: uid(),
            degree: 'Arquitectura y Urbanismo',
            institution: 'Universidad Nacional de Cuyo (UNCuyo)',
            start: d(2013, 3),
            end: d(2018, 11),
            current: false,
            description: 'Matrícula Profesional CAMZA activa.',
          },
        ],
      },
      {
        id: uid(),
        type: 'certificates',
        title: 'Certificaciones',
        visible: true,
        items: [
          {
            id: uid(),
            name: 'Coordinación de Proyectos BIM con Autodesk Revit & Navisworks',
            issuer: 'Escuela de Gestión de la Cámara Argentina de la Construcción',
            date: '2024-05',
          },
          {
            id: uid(),
            name: 'Arquitectura Sustentable y Eficiencia Energética Edilicia',
            issuer: 'Consejo Profesional de Arquitectura',
            date: '2022-09',
          },
        ],
      },
      {
        id: uid(),
        type: 'skills',
        title: 'Competencias',
        visible: true,
        groups: [
          {
            id: uid(),
            name: 'Software BIM & CAD',
            keywords: ['Autodesk Revit (BIM)', 'AutoCAD 2D/3D', 'SketchUp Pro', 'Lumion & V-Ray', 'Photoshop'],
          },
          {
            id: uid(),
            name: 'Obra & Gestión',
            keywords: ['Dirección de Obra', 'Cómputo y Presupuesto', 'Legajos Municipales', 'MS Project'],
          },
        ],
      },
    ],
  };
}

/**
 * 7) Preset Estudiantes & Primer Empleo / Pasantías
 */
export function createStudentFirstJobPreset(): Resume {
  return {
    id: uid(),
    documentName: 'Estudiante Universitario y Primer Empleo',
    updatedAt: now(),
    templateId: 'student',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#2563eb',
      fontFamily: 'poppins',
      baseFontSize: 10.5,
      headingScale: 1.22,
      spacing: 'comfortable',
      headerStyle: 'accent-bar',
      nameUppercase: false,
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Julieta Abril Mendoza',
          label: 'Estudiante Universitaria · Buscando Primer Empleo / Pasantía',
          email: 'julieta.mendoza.est@email.com',
          phone: '+54 351 612-4490',
          location: 'Córdoba Capital, Argentina',
          linkedin: 'linkedin.com/in/julietamendoza',
          website: 'portfolio-julieta.vercel.app',
          photo: '/avatars/foto_48.jpg',
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Objetivo profesional',
        visible: true,
        text:
          'Estudiante de 2.º año de Administración y Sistemas con promedio destacado (8.85), proactiva y con rápido aprendizaje. Busco mi primera experiencia laboral o pasantía part-time/full-time donde aportar organización, dominio de herramientas digitales y atención al detalle.',
      },
      {
        id: uid(),
        type: 'education',
        title: 'Formación académica',
        visible: true,
        items: [
          {
            id: uid(),
            degree: 'Licenciatura en Administración y Sistemas (2.º año en curso — 14 materias aprobadas)',
            institution: 'Universidad Nacional de Córdoba (UNC)',
            location: 'Córdoba',
            start: d(2024, 3),
            end: null,
            current: true,
            description: 'Promedio actual: 8.85 / 10. Integrante del Centro de Estudiantes y Tutorías de Ingresantes.',
          },
          {
            id: uid(),
            degree: 'Bachiller en Economía y Administración (Abanderada)',
            institution: 'Colegio Nacional de Monserrat',
            location: 'Córdoba',
            start: d(2018, 3),
            end: d(2023, 12),
            current: false,
            description: 'Mejor promedio de la promoción.',
          },
        ],
      },
      {
        id: uid(),
        type: 'projects',
        title: 'Proyectos académicos y actividades',
        visible: true,
        items: [
          {
            id: uid(),
            name: 'Simulación de Gestión para PyME Comercial (Trabajo Final Integrador)',
            url: '',
            start: d(2025, 6),
            end: d(2025, 11),
            current: false,
            summary:
              'Diseño de un tablero de control de ventas, costos y stock en Excel/Google Sheets y presentación ejecutiva ante tribunal docente.',
            highlights: ['Calificación obtenida: 10 (Sobresaliente).'],
          },
          {
            id: uid(),
            name: 'Voluntariado y Tutoría de Ingresantes Universitarios',
            url: '',
            start: d(2025, 2),
            end: null,
            current: true,
            summary:
              'Acompañamiento académico, organización de grupos de estudio y talleres de métodos de estudio para 45 ingresantes.',
            highlights: [],
          },
        ],
      },
      {
        id: uid(),
        type: 'certificates',
        title: 'Cursos y certificaciones',
        visible: true,
        items: [
          {
            id: uid(),
            name: 'Excel y Google Sheets para Gestión Administrativa',
            issuer: 'Coursera / Google Career Certificates',
            date: '2025-07',
          },
          {
            id: uid(),
            name: 'Atención al Cliente, Comunicación y Resolución de Problemas',
            issuer: 'Fundación Telefónica Movistar',
            date: '2025-04',
          },
        ],
      },
      {
        id: uid(),
        type: 'skills',
        title: 'Habilidades',
        visible: true,
        groups: [
          {
            id: uid(),
            name: 'Herramientas Digitales',
            keywords: ['Excel / Google Sheets', 'Canva', 'Notion', 'Word / PowerPoint', 'Trello'],
          },
          {
            id: uid(),
            name: 'Habilidades Blandas',
            keywords: ['Comunicación clara', 'Trabajo en equipo', 'Puntualidad', 'Organización', 'Aprendizaje rápido'],
          },
        ],
      },
      {
        id: uid(),
        type: 'languages',
        title: 'Idiomas',
        visible: true,
        items: [
          { id: uid(), language: 'Español', level: 'Nativo' },
          { id: uid(), language: 'Inglés', level: 'Intermedio Alto (B2 - First Certificate)' },
        ],
      },
    ],
  };
}

/**
 * 8) Preset Atención al Cliente, Recepción y Asistencia Administrativa
 */
export function createEditorialRosePreset(): Resume {
  return {
    id: uid(),
    documentName: 'Atención al Cliente y Administración',
    updatedAt: now(),
    templateId: 'pastel',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#db2777',
      fontFamily: 'playfair',
      baseFontSize: 10,
      headingScale: 1.25,
      spacing: 'compact',
      headerStyle: 'simple',
      nameUppercase: true,
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Carla Rodríguez',
          label: 'Recepcionista · Asistente Administrativa & Atención al Cliente',
          email: 'carla.rodriguez.adm@email.com',
          phone: '+54 11 4399-8210',
          location: 'Ciudad de Buenos Aires',
          linkedin: 'linkedin.com/in/carlarodriguez-asistente',
          website: '',
          photo: '/avatars/foto_09.jpg',
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Sobre mí',
        visible: true,
        text:
          'Persona proactiva, organizada y responsable con excelentes relaciones interpersonales. Cuento con 4 años de experiencia en recepción corporativa, gestión de agendas, facturación y atención personalizada tanto presencial como digital.',
      },
      {
        id: uid(),
        type: 'experience',
        title: 'Experiencia laboral',
        visible: true,
        items: [
          {
            id: uid(),
            position: 'Recepcionista y Asistente Administrativa',
            company: 'Centro Médico & Estético Las Cañitas',
            location: 'Buenos Aires',
            start: d(2023, 3),
            end: null,
            current: true,
            summary: '',
            highlights: [
              'Coordinación de agenda de 12 profesionales, recepción de pacientes y gestión de obras sociales.',
              'Facturación electrónica AFIP, cobros por Posnet/Mercado Pago y cierre diario de caja.',
            ],
          },
          {
            id: uid(),
            position: 'Asesora de Ventas y Atención en Salón',
            company: 'Boutique Ensigna',
            location: 'Buenos Aires',
            start: d(2021, 2),
            end: d(2023, 2),
            current: false,
            summary: '',
            highlights: [
              'Asesoramiento integral al cliente, fidelización, control de stock y armado de vidrieras.',
            ],
          },
        ],
      },
      {
        id: uid(),
        type: 'education',
        title: 'Educación',
        visible: true,
        items: [
          {
            id: uid(),
            degree: 'Tecnicatura Superior en Administración de Empresas',
            institution: 'Instituto Superior de Formación Técnica N.º 12',
            start: d(2020, 3),
            end: d(2022, 12),
            current: false,
            description: 'Graduada.',
          },
        ],
      },
      {
        id: uid(),
        type: 'skills',
        title: 'Habilidades',
        visible: true,
        groups: [
          {
            id: uid(),
            name: 'Competencias',
            keywords: ['Gestión de agendas y turnos', 'Facturación AFIP', 'Atención telefónica y WhatsApp Business', 'CRM y paquete Office'],
          },
        ],
      },
      {
        id: uid(),
        type: 'languages',
        title: 'Idiomas',
        visible: true,
        items: [
          { id: uid(), language: 'Español', level: 'Nativo' },
          { id: uid(), language: 'Portugués', level: 'Intermedio (B1)' },
        ],
      },
    ],
  };
}

export const CAREER_PRESETS: CareerPresetMeta[] = [
  {
    id: 'student-first-job',
    title: 'Estudiantes y Primer Empleo',
    category: 'Estudiantes',
    role: 'Primer Empleo · Pasantía · Proyectos Académicos',
    templateId: 'student',
    accentColor: '#2563eb',
    description: 'Ideal para estudiantes universitarios o secundarios sin experiencia previa: banner azul degradado, promedio, proyectos, cursos e idiomas.',
    create: createStudentFirstJobPreset,
  },
  {
    id: 'canva-dev',
    title: 'Programación y Desarrollo de Software',
    category: 'Programación',
    role: 'Desarrollador Full-Stack · Proyectos + Stack Técnico',
    templateId: 'sidebar',
    accentColor: '#3b5bdb',
    description: 'Diseño bicolor dividido en dos columnas: foto, educación y contacto a la izquierda; bloque de color, experiencia y proyectos a la derecha.',
    create: createCanvaDevPreset,
  },
  {
    id: 'engineering-ops',
    title: 'Arquitectura y Dirección de Obra',
    category: 'Arquitectura',
    role: 'Arquitecto Proyectista · BIM & Dirección Técnica',
    templateId: 'sidebar',
    accentColor: '#b45309',
    description: 'Diseño bicolor terracota para arquitectos, urbanistas e ingenieros civiles con foco en metros cuadrados construidos, Revit BIM y dirección de obra.',
    create: createEngineeringOpsPreset,
  },
  {
    id: 'marketing-ux',
    title: 'Marketing Digital y Diseño UX/UI',
    category: 'Diseño y Marketing',
    role: 'Especialista en Marketing · Product Designer',
    templateId: 'pastel',
    accentColor: '#9333ea',
    description: 'Diseño en tonos violeta pastel con formas circulares suaves, foto redonda y cápsulas de color en cada sección.',
    create: createMarketingCreativePreset,
  },
  {
    id: 'editorial-rose',
    title: 'Atención al Cliente y Administración',
    category: 'Administración',
    role: 'Recepcionista · Asistente Administrativa',
    templateId: 'pastel',
    accentColor: '#db2777',
    description: 'Diseño editorial en tonos rosa coral con tipografía Playfair Display, columna lateral cálida y lectura clara.',
    create: createEditorialRosePreset,
  },
  {
    id: 'finance-corp',
    title: 'Contabilidad, Finanzas y Gestión',
    category: 'Finanzas',
    role: 'Contador Público · Analista Financiero Senior',
    templateId: 'sidebar-dark',
    accentColor: '#1e3a8a',
    description: 'Columna izquierda completa en azul marino profundo con foto circular y cuerpo ejecutivo de alto contraste a la derecha.',
    create: createFinanceExecutivePreset,
  },
  {
    id: 'healthcare',
    title: 'Medicina, Enfermería y Salud',
    category: 'Salud',
    role: 'Lic. en Enfermería · Guardia y Cuidados Críticos',
    templateId: 'sidebar-dark',
    accentColor: '#0f766e',
    description: 'Columna lateral verde esmeralda clínico con foto, matrícula profesional, guardias hospitalarias y certificaciones médicas.',
    create: createHealthcarePreset,
  },
  {
    id: 'academic-apa',
    title: 'Docencia e Investigación (Normas APA 7)',
    category: 'Docencia y APA 7',
    role: 'Investigadora · Docente · Publicaciones APA 7.ª ed.',
    templateId: 'academic',
    accentColor: '#1e3a8a',
    description: 'Formato académico y científico bajo normas APA 7.ª edición con Times New Roman, encabezado clásico y sangría francesa en publicaciones.',
    create: createAcademicApaPreset,
  },
];

export function resolveAvatarPath(samplePhoto: string): string {
  if (!samplePhoto) return '';
  if (
    samplePhoto.startsWith('/avatars/') ||
    samplePhoto.startsWith('http://') ||
    samplePhoto.startsWith('https://') ||
    samplePhoto.startsWith('data:')
  ) {
    return samplePhoto;
  }
  const clean = samplePhoto.replace(/^\/+/, '').replace(/^avatars\//, '');
  return `/avatars/${clean}`;
}

/**
 * Crea un CV completo listo para editar a partir de cualquiera de las 50 plantillas
 * del catálogo (Bloques A–E), usando su foto real (`foto_01.jpg`–`foto_50.jpg`),
 * paleta HEX, tipografía de Google Fonts y perfil profesional concordante.
 */
export function createResumeFromCatalog50(tpl: CatalogTemplateConfig): Resume {
  const profile = PERSONAS_50[tpl.id] ?? PHOTO_PROFILES[tpl.samplePhoto] ?? PHOTO_PROFILES['foto_01.jpg'];
  const slug = profile.name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '.');

  const experienceItems =
    profile.experience !== undefined
      ? profile.experience.map((w) => ({
          id: uid(),
          position: w.position,
          company: w.company,
          location: w.location,
          start: w.start,
          end: w.end,
          current: w.current,
          summary: w.summary ?? '',
          highlights: w.highlights,
        }))
      : [
          {
            id: uid(),
            position: profile.role,
            company: profile.company,
            location: 'Modalidad Híbrida',
            start: d(2023, 3),
            end: null,
            current: true,
            summary: '',
            highlights: [
              'Liderazgo de iniciativas clave del área, cumpliendo objetivos trimestrales con mejora continua en indicadores de calidad.',
              'Colaboración transversal con equipos multidisciplinarios y presentación de reportes ejecutivos de resultados.',
            ],
          },
          {
            id: uid(),
            position: 'Especialista Semi-Senior',
            company: 'Consultora & Servicios Asociados',
            location: 'Argentina',
            start: d(2020, 2),
            end: d(2023, 2),
            current: false,
            summary: '',
            highlights: [
              'Ejecución y seguimiento de proyectos operativos, optimizando tiempos de respuesta y satisfacción del cliente.',
            ],
          },
        ];

  const educationItems =
    profile.education !== undefined
      ? profile.education.map((e) => ({
          id: uid(),
          degree: e.degree,
          institution: e.institution,
          location: e.location ?? '',
          start: e.start,
          end: e.end,
          current: e.current,
          description: e.description,
        }))
      : [
          {
            id: uid(),
            degree: profile.degree,
            institution: 'Universidad Nacional',
            start: d(2016, 3),
            end: d(2021, 12),
            current: false,
            description: 'Formación universitaria completa.',
          },
        ];

  const languageItems = (
    profile.languages ?? [
      { language: 'Español', level: 'Nativo' },
      { language: 'Inglés', level: 'Avanzado (C1)' },
    ]
  ).map((l) => ({ id: uid(), language: l.language, level: l.level }));

  const sections: Resume['sections'] = [
    {
      id: uid(),
      type: 'basics',
      title: 'Datos personales',
      visible: true,
      fields: {
        name: profile.name,
        label: profile.role,
        email: `${slug}@email.com`,
        phone: '+54 9 351 480-9210',
        location: profile.location ?? 'Argentina',
        linkedin: `linkedin.com/in/${slug}`,
        website: '',
        photo: tpl.showPhoto ? resolveAvatarPath(tpl.samplePhoto) : null,
      },
    },
    {
      id: uid(),
      type: 'summary',
      title: 'Perfil profesional',
      visible: true,
      text: profile.summary,
    },
    {
      id: uid(),
      type: 'experience',
      title: 'Experiencia laboral',
      visible: experienceItems.length > 0,
      items: experienceItems,
    },
    {
      id: uid(),
      type: 'education',
      title: 'Formación académica',
      visible: true,
      items: educationItems,
    },
  ];

  if (profile.projects && profile.projects.length > 0) {
    sections.push({
      id: uid(),
      type: 'projects',
      title: profile.projectsTitle ?? 'Proyectos académicos',
      visible: true,
      items: profile.projects.map((p) => ({
        id: uid(),
        name: p.name,
        url: p.url,
        start: p.start,
        end: p.end,
        current: p.current,
        summary: p.summary,
        highlights: p.highlights ?? [],
      })),
    });
  }

  sections.push(
    {
      id: uid(),
      type: 'skills',
      title: 'Habilidades',
      visible: true,
      groups: [
        {
          id: uid(),
          name: 'Competencias Clave',
          keywords: profile.skills,
        },
      ],
    },
    {
      id: uid(),
      type: 'languages',
      title: 'Idiomas',
      visible: true,
      items: languageItems,
    },
  );

  return {
    id: uid(),
    documentName: `${tpl.name} — ${profile.name}`,
    updatedAt: now(),
    templateId: 'catalog',
    theme: {
      ...DEFAULT_THEME,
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
      baseFontSize: 10,
      headingScale: 1.22,
      spacing: 'compact',
      headerStyle: 'underline',
      nameUppercase: false,
    },
    sections,
  };
}
