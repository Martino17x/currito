import { uid } from '../lib/id';
import { PRESET_AVATARS } from './presetAvatars';
import { createCommercialSampleResume, createSampleResume, DEFAULT_THEME } from './defaults';
import type {
  DateRef,
  EducationItem,
  LanguageItem,
  ProjectItem,
  Resume,
  SkillGroup,
  TemplateId,
  WorkItem,
} from '../types/resume';

const now = () => new Date().toISOString();
const d = (year: number, month?: number): DateRef => ({ year, month });

/* =========================================================================
   1. CATALINA ESTÉVEZ — Diseñadora UX / UI (Preset 'catalina-ux')
   Paleta: Peach / Sand (#d49b78 / #e7b899), estilo asimétrico cálido.
   ========================================================================= */
export function createCatalinaUxPreset(): Resume {
  const work: WorkItem[] = [
    {
      id: uid(),
      position: 'Lead UX / UI Product Designer',
      company: 'Studio Shodwe — Innovación Digital',
      location: 'Buenos Aires, Argentina',
      start: d(2022, 3),
      end: null,
      current: true,
      summary: '',
      highlights: [
        'Lidero el diseño de producto de punta a punta para aplicaciones móviles y SaaS B2B.',
        'Diseñé y documenté un Design System unificado en Figma, reduciendo los tiempos de entrega del equipo de ingeniería en un 35%.',
        'Conduzco sesiones de UX research cuantitativo y cualitativo con más de 100 usuarios activos por trimestre.',
      ],
    },
    {
      id: uid(),
      position: 'Senior UX Designer',
      company: 'Borcelle Technologies',
      location: 'Córdoba, Argentina',
      start: d(2019, 5),
      end: d(2022, 2),
      current: false,
      summary: '',
      highlights: [
        'Estructuré la arquitectura de información y flujos de usuario para plataformas fintech y pasarelas de pago.',
        'Diseñé wireframes interactivos y prototipos de alta fidelidad validados mediante pruebas de usabilidad y árboles de decisión.',
        'Colaboré estrechamente con Product Managers para alinear KPIs de retención (+24%) con mejoras en la interfaz.',
      ],
    },
    {
      id: uid(),
      position: 'UI/UX Designer Junior',
      company: 'Larana Creative Agency',
      location: 'Remoto',
      start: d(2018, 1),
      end: d(2019, 4),
      current: false,
      summary: '',
      highlights: [
        'Creación de interfaces para sitios web corporativos y e-commerce responsivos.',
        'Desarrollo de guías de estilo, microinteracciones y assets visuales vectoriales.',
      ],
    },
  ];

  const education: EducationItem[] = [
    {
      id: uid(),
      degree: 'Licenciatura en Diseño y Comunicación Visual',
      institution: 'Universidad Borcelle de Artes Digitales',
      location: 'Buenos Aires, Argentina',
      start: d(2014),
      end: d(2018),
      current: false,
      description: 'Especialización en Interacción Humano-Computadora y Diseño Editorial.',
    },
    {
      id: uid(),
      degree: 'Certificación Profesional en UX Research & Interaction',
      institution: 'Nielsen Norman Group (NN/g)',
      location: 'Online',
      start: d(2020),
      end: d(2020),
      current: false,
      description: 'Metodologías ágiles de investigación, tests de usabilidad y diseño centrado en el usuario.',
    },
  ];

  const skills: SkillGroup[] = [
    {
      id: uid(),
      name: 'Software & Herramientas',
      keywords: ['Figma', 'Adobe XD', 'Sketch', 'Illustrator', 'Photoshop', 'Principle', 'Miro'],
    },
    {
      id: uid(),
      name: 'Especialidades UX/UI',
      keywords: [
        'Design Systems',
        'UX Research',
        'User Journey Mapping',
        'Wireframing',
        'Prototipado Interactivo',
        'Arquitectura de Información',
        'Usability Testing',
      ],
    },
  ];

  const languages: LanguageItem[] = [
    { id: uid(), language: 'Español', level: 'Nativo' },
    { id: uid(), language: 'Inglés', level: 'Avanzado (C1)' },
    { id: uid(), language: 'Italiano', level: 'Intermedio (B1)' },
  ];

  const projects: ProjectItem[] = [
    {
      id: uid(),
      name: 'FinFlow — App Financiera Multi-Moneda',
      url: 'https://figma.com/@catalinaux/finflow',
      start: d(2023),
      end: null,
      current: false,
      summary: 'Rediseño completo de experiencia móvil para gestión patrimonial con 4.9★ en App Store.',
      highlights: [],
    },
    {
      id: uid(),
      name: 'Aura Design System',
      url: 'https://figma.com/@catalinaux/aura-ds',
      start: d(2022),
      end: null,
      current: false,
      summary: 'Biblioteca de 120+ componentes accesibles WCAG 2.1 AA con soporte dark mode nativo.',
      highlights: [],
    },
  ];

  return {
    id: uid(),
    documentName: 'CV Diseño UX & Producto Digital — Catalina Estévez',
    updatedAt: now(),
    templateId: 'catalina-ux',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#d49b78',
      fontFamily: 'helvetica',
      baseFontSize: 10,
      headingScale: 1.2,
      spacing: 'comfortable',
      headerStyle: 'accent-bar',
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Catalina Estévez',
          label: 'Diseñadora UX / UI & Product Designer',
          email: 'catalina.ux@estudioborcelle.com',
          phone: '+54 11 4892-3104',
          location: 'Buenos Aires, Argentina',
          linkedin: 'linkedin.com/in/catalina-estevez-ux',
          website: 'catalinaui.design',
          photo: PRESET_AVATARS.catalinaUx,
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Sobre mí',
        visible: true,
        text:
          'Diseñadora de Experiencia de Usuario con más de 5 años creando productos digitales intuitivos, sistemas de diseño escalables y experiencias móviles que conectan objetivos de negocio con las necesidades reales de los usuarios. Apasionada por la investigación cualitativa y la simplicidad visual.',
      },
      { id: uid(), type: 'experience', title: 'Experiencia laboral', visible: true, items: work },
      { id: uid(), type: 'education', title: 'Educación y formación', visible: true, items: education },
      { id: uid(), type: 'skills', title: 'Habilidades y herramientas', visible: true, groups: skills },
      { id: uid(), type: 'projects', title: 'Proyectos destacados', visible: true, items: projects },
      { id: uid(), type: 'languages', title: 'Idiomas', visible: true, items: languages },
    ],
  };
}

/* =========================================================================
   2. CARLA RODRÍGUEZ — Vendedora / Asistente Comercial (Preset 'carla-sales')
   Paleta: Blush Pink (#d88ba8 / #b35d7c), barra lateral suave y pills.
   ========================================================================= */
export function createCarlaSalesPreset(): Resume {
  const work: WorkItem[] = [
    {
      id: uid(),
      position: 'Ejecutiva de Ventas Senior',
      company: 'Grupo Fontana Indumentaria & Retail',
      location: 'Rosario, Santa Fe',
      start: d(2022, 1),
      end: null,
      current: true,
      summary: '',
      highlights: [
        'Atención personalizada en salón y ventas corporativas B2B, superando las metas comerciales mensuales en un 28% de forma sostenida.',
        'Manejo de caja, facturación electrónica, control de inventario y arqueos diarios.',
        'Fidelización de clientes mediante asesoramiento integral y seguimiento postventa multicanal.',
      ],
    },
    {
      id: uid(),
      position: 'Asistente de Ventas y Atención al Cliente',
      company: 'Tiendas Glicina Hogar',
      location: 'Córdoba, Argentina',
      start: d(2019, 4),
      end: d(2021, 12),
      current: false,
      summary: '',
      highlights: [
        'Asesoramiento a clientes en selección de productos de decoración y artículos de hogar.',
        'Coordinación del armado de vidrieras, exhibición en punto de venta y reposición estratégica de stock.',
        'Gestión de consultas y reclamos vía WhatsApp Business con índice de satisfacción del 95%.',
      ],
    },
    {
      id: uid(),
      position: 'Promotora y Vendedora',
      company: 'Bellas Artes Accesorios',
      location: 'Córdoba, Argentina',
      start: d(2017, 8),
      end: d(2019, 3),
      current: false,
      summary: '',
      highlights: [
        'Demostración de productos en stands comerciales y ferias sectoriales.',
        'Control de stock, registro de pedidos y apertura/cierre de local.',
      ],
    },
  ];

  const education: EducationItem[] = [
    {
      id: uid(),
      degree: 'Tecnicatura Superior en Comercialización y Marketing',
      institution: 'Instituto de Formación Empresarial',
      location: 'Córdoba, Argentina',
      start: d(2015),
      end: d(2018),
      current: false,
      description: 'Especialidad en técnicas de venta, negociación y comportamiento del consumidor.',
    },
    {
      id: uid(),
      degree: 'Curso de Negociación Estratégica y Manejo de Objeciones',
      institution: 'Escuela de Negocios del Centro',
      location: '',
      start: d(2021),
      end: d(2021),
      current: false,
      description: 'Técnicas modernas de cierre comercial y comunicación persuasiva.',
    },
  ];

  const skills: SkillGroup[] = [
    {
      id: uid(),
      name: 'Competencias Comerciales',
      keywords: [
        'Negociación y cierre',
        'Atención al cliente',
        'Control de stock e inventario',
        'Manejo de caja y POS',
        'Visual merchandising',
        'Fidelización de clientes',
        'Resolución de conflictos',
      ],
    },
    {
      id: uid(),
      name: 'Herramientas Digitales',
      keywords: ['Excel intermedio', 'Salesforce CRM', 'WhatsApp Business', 'Sistemas TPV / Lince', 'Canva'],
    },
  ];

  const languages: LanguageItem[] = [
    { id: uid(), language: 'Español', level: 'Nativo' },
    { id: uid(), language: 'Inglés', level: 'Intermedio (B2)' },
  ];

  return {
    id: uid(),
    documentName: 'CV Comercial, Ventas & Atención — Carla Rodríguez',
    updatedAt: now(),
    templateId: 'carla-sales',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#b35d7c',
      fontFamily: 'helvetica',
      baseFontSize: 10,
      headingScale: 1.15,
      spacing: 'comfortable',
      headerStyle: 'simple',
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Carla Rodríguez',
          label: 'Vendedora & Asistente Comercial',
          email: 'carla.rodriguez.ventas@gmail.com',
          phone: '+54 351 682-9014',
          location: 'Córdoba Capital, Argentina',
          linkedin: 'linkedin.com/in/carla-rodriguez-comercial',
          website: '',
          photo: PRESET_AVATARS.carlaSales,
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Perfil profesional',
        visible: true,
        text:
          'Profesional comercial con más de 6 años de experiencia en ventas físicas y digitales, atención personalizada y control de stock. Destacada capacidad para empatizar con el cliente, detectar necesidades y concretar cierres efectivos que generan relaciones de largo plazo. Proactiva, organizada y orientada al cumplimiento de objetivos del equipo.',
      },
      { id: uid(), type: 'experience', title: 'Experiencia laboral', visible: true, items: work },
      { id: uid(), type: 'education', title: 'Educación', visible: true, items: education },
      { id: uid(), type: 'skills', title: 'Habilidades', visible: true, groups: skills },
      { id: uid(), type: 'languages', title: 'Idiomas', visible: true, items: languages },
    ],
  };
}

/* =========================================================================
   3. HORTENCIA MÁRQUEZ — Contadora Pública (Preset 'hortencia-audit')
   Paleta: Lavender / Lilac (#8b5cf6 / #7c3aed), curva lateral y estructura contable.
   ========================================================================= */
export function createHortenciaAuditPreset(): Resume {
  const work: WorkItem[] = [
    {
      id: uid(),
      position: 'Senior Audit Manager — Auditoría Externa',
      company: 'Márquez, Valdés & Asociados (Consultores)',
      location: 'Mendoza, Argentina',
      start: d(2021, 2),
      end: null,
      current: true,
      summary: '',
      highlights: [
        'Lidero auditorías contables y tributarias para empresas multinacionales y holdings del sector agroindustrial y vitivinícola.',
        'Emisión de dictámenes de estados financieros bajo normas NIIF / IFRS y control interno SOX 404.',
        'Planificación fiscal corporativa, logrando un ahorro de contingencias impositivas del 20% para la cartera de clientes.',
      ],
    },
    {
      id: uid(),
      position: 'Auditora Senior de Impuestos y Finanzas',
      company: 'KPMG Advisory Services',
      location: 'Buenos Aires, Argentina',
      start: d(2017, 3),
      end: d(2021, 1),
      current: false,
      summary: '',
      highlights: [
        'Revisión y liquidación de impuestos nacionales y provinciales (Ganancias, IVA, Ingresos Brutos, Precios de Transferencia).',
        'Atención de inspecciones y requerimientos ante organismos fiscales de recaudación.',
        'Elaboración de informes de due diligence financiero para procesos de compra y fusión de empresas.',
      ],
    },
    {
      id: uid(),
      position: 'Analista Contable Semi-Senior',
      company: 'Corporación Financiera Andina',
      location: 'Mendoza, Argentina',
      start: d(2015, 6),
      end: d(2017, 2),
      current: false,
      summary: '',
      highlights: [
        'Cierres contables mensuales, conciliaciones bancarias y análisis de cuentas patrimoniales y de resultados.',
        'Preparación de balances de sumas y saldos para presentación ante el Consejo Profesional de Ciencias Económicas.',
      ],
    },
  ];

  const education: EducationItem[] = [
    {
      id: uid(),
      degree: 'Contadora Pública Nacional (Mat. CPCE 14.892)',
      institution: 'Universidad Nacional de Cuyo',
      location: 'Mendoza, Argentina',
      start: d(2010),
      end: d(2015),
      current: false,
      description: 'Graduada con honores. Promedio general: 9.15.',
    },
    {
      id: uid(),
      degree: 'Maestría en Auditoría y Tributación Internacional',
      institution: 'Escuela de Postgrado en Negocios',
      location: 'Buenos Aires',
      start: d(2018),
      end: d(2020),
      current: false,
      description: 'Tesis de posgrado sobre impacto de NIIF 16 en valuación de activos corporativos.',
    },
  ];

  const skills: SkillGroup[] = [
    {
      id: uid(),
      name: 'Especialidades Contables',
      keywords: [
        'NIIF / IFRS',
        'Auditoría Financiera',
        'Compliance Tributario',
        'Due Diligence',
        'Precios de Transferencia',
        'Consolidación de Balances',
        'Control Interno SOX',
      ],
    },
    {
      id: uid(),
      name: 'Sistemas & ERP',
      keywords: ['SAP ERP (FI/CO)', 'Tango Gestión', 'QuickBooks Enterprise', 'Excel Financiero / Macros', 'Power BI'],
    },
  ];

  const languages: LanguageItem[] = [
    { id: uid(), language: 'Español', level: 'Nativo' },
    { id: uid(), language: 'Inglés', level: 'Bilingüe / C2 Profesional' },
  ];

  return {
    id: uid(),
    documentName: 'CV Contabilidad, Auditoría & Impuestos — Hortencia Márquez',
    updatedAt: now(),
    templateId: 'hortencia-audit',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#7c3aed',
      fontFamily: 'helvetica',
      baseFontSize: 10,
      headingScale: 1.2,
      spacing: 'comfortable',
      headerStyle: 'accent-bar',
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Hortencia Márquez',
          label: 'Contadora Pública · Especialista en Auditoría & Impuestos',
          email: 'hmarquez.cpa@marquezconsultores.com',
          phone: '+54 261 429-8711',
          location: 'Mendoza, Argentina',
          linkedin: 'linkedin.com/in/hortencia-marquez-cpa',
          website: '',
          photo: PRESET_AVATARS.hortenciaAudit,
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Perfil profesional',
        visible: true,
        text:
          'Contadora Pública matriculada con más de 8 años de sólida trayectoria liderando auditorías externas, estructuración fiscal corporativa y estados financieros bajo normas internacionales NIIF en firmas multinacionales. Enfoque riguroso en compliance, mitigación de riesgos y asesoramiento de alto valor para directorios y comités de auditoría.',
      },
      { id: uid(), type: 'experience', title: 'Experiencia laboral', visible: true, items: work },
      { id: uid(), type: 'education', title: 'Formación académica', visible: true, items: education },
      { id: uid(), type: 'skills', title: 'Habilidades profesionales', visible: true, groups: skills },
      { id: uid(), type: 'languages', title: 'Idiomas', visible: true, items: languages },
    ],
  };
}

/* =========================================================================
   4. FRANCISCO MERCADO — Contador Senior / Director Financiero (Preset 'francisco-corporate')
   Paleta: Deep Navy (#1e3a5f) con badge Sky Blue (#93c5fd), layout ejecutivo sobrio.
   ========================================================================= */
export function createFranciscoCorporatePreset(): Resume {
  const work: WorkItem[] = [
    {
      id: uid(),
      position: 'Director de Contabilidad y Finanzas (CFO)',
      company: 'Mercado Industrial Group S.A.',
      location: 'Buenos Aires, Argentina',
      start: d(2020, 1),
      end: null,
      current: true,
      summary: '',
      highlights: [
        'Dirección estratégica de los departamentos de Contabilidad, Tesorería y Control de Gestión para 4 plantas industriales.',
        'Optimización de la estructura de capital de trabajo y renegociación de pasivos financieros por más de USD 15M.',
        'Liderazgo en la implementación integral de SAP S/4HANA Finance, integrando reportes en tiempo real para el Directorio.',
      ],
    },
    {
      id: uid(),
      position: 'Senior Accounting & Tax Manager',
      company: 'Price & Waters Consultores',
      location: 'Buenos Aires, Argentina',
      start: d(2015, 3),
      end: d(2019, 12),
      current: false,
      summary: '',
      highlights: [
        'Supervisión del cierre contable mensual y anual de 12 empresas clientes del sector energético e inmobiliario.',
        'Diseño de matrices de planificación fiscal preventiva y atención directa a auditores externos de Big Four.',
        'Capacitación continua a equipos contables en actualización de resoluciones técnicas CPCE y normas NIIF.',
      ],
    },
    {
      id: uid(),
      position: 'Contador Senior',
      company: 'Banco Regional de Comercio',
      location: 'Córdoba, Argentina',
      start: d(2012, 2),
      end: d(2015, 2),
      current: false,
      summary: '',
      highlights: [
        'Análisis de liquidez diaria, conciliación de operaciones interbancarias y cumplimiento ante el Banco Central (BCRA).',
        'Emisión de balances consolidados trimestrales y preparación de ratios de solvencia y apalancamiento.',
      ],
    },
  ];

  const education: EducationItem[] = [
    {
      id: uid(),
      degree: 'Contador Público Nacional',
      institution: 'Universidad de Buenos Aires (UBA)',
      location: 'Buenos Aires, Argentina',
      start: d(2007),
      end: d(2012),
      current: false,
      description: 'Orientación en Finanzas Corporativas y Mercado de Capitales.',
    },
    {
      id: uid(),
      degree: 'Master of Business Administration (MBA) en Finanzas',
      institution: 'IAE Business School',
      location: 'Pilar, Buenos Aires',
      start: d(2016),
      end: d(2018),
      current: false,
      description: 'Liderazgo ejecutivo, valoración de empresas y fusiones/adquisiciones (M&A).',
    },
  ];

  const skills: SkillGroup[] = [
    {
      id: uid(),
      name: 'Gestión Ejecutiva & Financiera',
      keywords: [
        'Planificación Presupuestaria',
        'Consolidación Contable',
        'Flujo de Fondos (Cash Flow)',
        'Fusiones & Adquisiciones',
        'Auditoría y Compliance',
        'Relación con Inversores',
        'Estrategia Fiscal',
      ],
    },
    {
      id: uid(),
      name: 'Plataformas & Herramientas',
      keywords: ['SAP S/4HANA', 'Oracle Financials', 'Power BI Dashboarding', 'Hyperion Financial', 'Excel Avanzado / VBA'],
    },
  ];

  const languages: LanguageItem[] = [
    { id: uid(), language: 'Español', level: 'Nativo' },
    { id: uid(), language: 'Inglés', level: 'C1 Profesional' },
    { id: uid(), language: 'Portugués', level: 'Intermedio' },
  ];

  return {
    id: uid(),
    documentName: 'CV Dirección Corporativa & Finanzas — Francisco Mercado',
    updatedAt: now(),
    templateId: 'francisco-corporate',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#1e3a5f',
      fontFamily: 'helvetica',
      baseFontSize: 10,
      headingScale: 1.25,
      spacing: 'comfortable',
      headerStyle: 'accent-bar',
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Francisco Mercado',
          label: 'Contador Público · Director Financiero (CFO)',
          email: 'fmercado@mercadocorp.com',
          phone: '+54 11 5903-8822',
          location: 'Buenos Aires, Argentina',
          linkedin: 'linkedin.com/in/francisco-mercado-cfo',
          website: '',
          photo: PRESET_AVATARS.franciscoCorporate,
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Perfil ejecutivo',
        visible: true,
        text:
          'Contador Público y Director Financiero con más de 12 años de trayectoria liderando la estrategia contable, tributaria y presupuestaria en empresas corporativas e industriales de primer nivel. Experiencia comprobada en reporting a directorios, reestructuración de pasivos, implementación de sistemas ERP y consolidación de balances multinacionales.',
      },
      { id: uid(), type: 'experience', title: 'Experiencia ejecutiva', visible: true, items: work },
      { id: uid(), type: 'education', title: 'Formación académica', visible: true, items: education },
      { id: uid(), type: 'skills', title: 'Competencias directivas', visible: true, groups: skills },
      { id: uid(), type: 'languages', title: 'Idiomas', visible: true, items: languages },
    ],
  };
}

/* =========================================================================
   5. EMILIA RAMÍREZ — Atención al Cliente / Retail (Preset 'emilia-retail')
   Paleta: Sand / Nude (#f5ebe0 / #a3704c), tipografía serif editorial y fondo cálido.
   ========================================================================= */
export function createEmiliaRetailPreset(): Resume {
  const work: WorkItem[] = [
    {
      id: uid(),
      position: 'Coordinadora de Salón & Atención al Cliente',
      company: 'Casa Bohemia Retail & Decoración',
      location: 'Córdoba Capital, Argentina',
      start: d(2022, 2),
      end: null,
      current: true,
      summary: '',
      highlights: [
        'Superviso el equipo de atención al cliente y ventas en tienda insignia, incrementando el índice de satisfacción (CSAT) al 96%.',
        'Gestión integral del salón de ventas, resolución asertiva de cambios y reclamos, y fidelización de clientes VIP.',
        'Capacitación del personal en protocolos de hospitalidad, venta consultiva y orden del punto de venta.',
      ],
    },
    {
      id: uid(),
      position: 'Asesora de Experiencia y Ventas',
      company: 'Maison Étoile Boutique',
      location: 'Córdoba, Argentina',
      start: d(2019, 5),
      end: d(2022, 1),
      current: false,
      summary: '',
      highlights: [
        'Asesoramiento personalizado en moda femenina, generando ventas cruzadas y recurrentes que superaron los objetivos del local.',
        'Recepción de mercadería, control minucioso de stock y armado de vitrinas de temporada.',
        'Manejo de caja, medios de pago digitales y emisión de comprobantes fiscales.',
      ],
    },
    {
      id: uid(),
      position: 'Representante de Atención al Cliente',
      company: 'Galería Central Shopping',
      location: 'Córdoba, Argentina',
      start: d(2017, 3),
      end: d(2019, 4),
      current: false,
      summary: '',
      highlights: [
        'Atención de mesa de informes, orientación al público y soporte en eventos promocionales del centro comercial.',
        'Gestión de libros de quejas y sugerencias, canalizando soluciones rápidas con las marcas adheridas.',
      ],
    },
  ];

  const education: EducationItem[] = [
    {
      id: uid(),
      degree: 'Tecnicatura en Relaciones Públicas y Gestión de Clientes',
      institution: 'Escuela Superior de Comunicación',
      location: 'Córdoba, Argentina',
      start: d(2015),
      end: d(2018),
      current: false,
      description: 'Especialización en experiencia de cliente (CX), comunicación institucional y ceremonial.',
    },
    {
      id: uid(),
      degree: 'Diplomado en Customer Experience & Retail Management',
      institution: 'Instituto de Capacitación Empresaria',
      location: 'Online',
      start: d(2020),
      end: d(2020),
      current: false,
      description: 'Estrategias omnicanal y fidelización de usuarios en retail.',
    },
  ];

  const skills: SkillGroup[] = [
    {
      id: uid(),
      name: 'Atención & Servicio',
      keywords: [
        'Customer Experience (CX)',
        'Resolución de Conflictos',
        'Fidelización VIP',
        'Comunicación Asertiva',
        'Venta Consultiva',
        'Protocolo y Hospitalidad',
        'Gestión de Salón',
      ],
    },
    {
      id: uid(),
      name: 'Herramientas de Gestión',
      keywords: ['Zendesk', 'Shopify POS', 'Zoho CRM', 'Excel Intermedio', 'Canva Pro'],
    },
  ];

  const languages: LanguageItem[] = [
    { id: uid(), language: 'Español', level: 'Nativo' },
    { id: uid(), language: 'Francés', level: 'Intermedio (B1)' },
    { id: uid(), language: 'Inglés', level: 'Intermedio (B2)' },
  ];

  return {
    id: uid(),
    documentName: 'CV Atención al Cliente & Retail — Emilia Ramírez',
    updatedAt: now(),
    templateId: 'emilia-retail',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#9c6644',
      fontFamily: 'georgia',
      baseFontSize: 10.5,
      headingScale: 1.2,
      spacing: 'comfortable',
      headerStyle: 'underline',
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Emilia Ramírez',
          label: 'Especialista en Atención al Cliente · Retail & Experiencia',
          email: 'emilia.ramirez.retail@gmail.com',
          phone: '+54 351 740-1928',
          location: 'Córdoba Capital, Argentina',
          linkedin: 'linkedin.com/in/emilia-ramirez-cx',
          website: '',
          photo: PRESET_AVATARS.emiliaRetail,
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Perfil profesional',
        visible: true,
        text:
          'Especialista en Atención al Cliente y gestión de salón en retail con más de 6 años de experiencia brindando un servicio de excelencia. Enfocada en la satisfacción integral del cliente, resolución ágil de incidencias y liderazgo de equipos de ventas con empatía, elegancia y orientación a resultados comerciales.',
      },
      { id: uid(), type: 'experience', title: 'Experiencia laboral', visible: true, items: work },
      { id: uid(), type: 'education', title: 'Educación y diplomados', visible: true, items: education },
      { id: uid(), type: 'skills', title: 'Habilidades principales', visible: true, groups: skills },
      { id: uid(), type: 'languages', title: 'Idiomas', visible: true, items: languages },
    ],
  };
}

/* =========================================================================
   6. ANDRADE FRANCISCO — Especialista en Marketing (Preset 'andrade-marketing')
   Paleta: Slate Blue & Dark Charcoal (#1e293b / #2563eb), header con foto a la derecha y divisores.
   ========================================================================= */
export function createAndradeMarketingPreset(): Resume {
  const work: WorkItem[] = [
    {
      id: uid(),
      position: 'Growth Marketing Lead',
      company: 'Nexus Media Group — Agencia de Performance',
      location: 'Buenos Aires, Argentina',
      start: d(2021, 4),
      end: null,
      current: true,
      summary: '',
      highlights: [
        'Lidero la estrategia de adquisición paga en Meta Ads, Google Ads y TikTok Ads para clientes de e-commerce y SaaS.',
        'Gestión y optimización de presupuestos publicitarios de más de USD 80K mensuales con un ROAS promedio de 4.5x.',
        'Diseño de embudos de conversión (funnels), tests A/B continuos en landing pages y reducción del CAC en un 22%.',
      ],
    },
    {
      id: uid(),
      position: 'Especialista en Marketing Digital & Paid Media',
      company: 'Vértice Digital Studio',
      location: 'Córdoba, Argentina',
      start: d(2018, 6),
      end: d(2021, 3),
      current: false,
      summary: '',
      highlights: [
        'Planificación y ejecución de campañas de generación de leads B2B e inbound marketing.',
        'Implementación de flujos de automatización de email marketing en HubSpot y Klaviyo con tasas de apertura del 38%.',
        'Creación de dashboards de analítica y atribución en Google Looker Studio y GA4.',
      ],
    },
    {
      id: uid(),
      position: 'Analista de Contenidos y Redes Sociales',
      company: 'Punto Creativo Marketing',
      location: 'Córdoba, Argentina',
      start: d(2016, 2),
      end: d(2018, 5),
      current: false,
      summary: '',
      highlights: [
        'Redacción publicitaria persuasiva (copywriting), diseño de grillas de contenido y monitoreo de métricas de engagement.',
        'Coordinación de campañas con influencers y creadores de contenido UGC.',
      ],
    },
  ];

  const education: EducationItem[] = [
    {
      id: uid(),
      degree: 'Licenciatura en Marketing y Publicidad',
      institution: 'Universidad Siglo 21',
      location: 'Córdoba, Argentina',
      start: d(2012),
      end: d(2016),
      current: false,
      description: 'Especialidad en Marketing Digital, Métricas de Rendimiento y Estrategia de Marca.',
    },
    {
      id: uid(),
      degree: 'Certificación Avanzada en Google Ads, GA4 & Meta Blueprint',
      institution: 'Google / Meta Professional Certification',
      location: 'Online',
      start: d(2020),
      end: d(2020),
      current: false,
      description: 'Especialista certificado en Search, Display, Video y Analítica Avanzada.',
    },
  ];

  const skills: SkillGroup[] = [
    {
      id: uid(),
      name: 'Estrategia de Crecimiento',
      keywords: [
        'Paid Media (Meta / Google / TikTok)',
        'Growth Marketing',
        'Funnel Optimization',
        'A/B Testing & CRO',
        'Email Automation',
        'SEO Técnico & Contenidos',
        'Copywriting Persuasivo',
      ],
    },
    {
      id: uid(),
      name: 'Herramientas de Analítica',
      keywords: ['Google Analytics 4', 'Looker Studio', 'HubSpot CRM', 'Klaviyo', 'SEMrush', 'Meta Ads Manager'],
    },
  ];

  const languages: LanguageItem[] = [
    { id: uid(), language: 'Español', level: 'Nativo' },
    { id: uid(), language: 'Inglés', level: 'Avanzado (C1)' },
  ];

  const projects: ProjectItem[] = [
    {
      id: uid(),
      name: 'Escalamiento E-commerce Moda — Caso de Éxito',
      url: 'https://andradefrancisco.marketing/case-moda',
      start: d(2023),
      end: null,
      current: false,
      summary: 'Escalamiento de facturación mensual de 20K a 120K USD en 6 meses mediante campañas de performance.',
      highlights: [],
    },
    {
      id: uid(),
      name: 'Framework de Atribución Multi-Touch',
      url: 'https://andradefrancisco.marketing/attribution',
      start: d(2022),
      end: null,
      current: false,
      summary: 'Plantilla de analítica avanzada para atribución de canales en e-commerce con más de 2.000 descargas.',
      highlights: [],
    },
  ];

  return {
    id: uid(),
    documentName: 'CV Growth & Marketing Digital — Andrade Francisco',
    updatedAt: now(),
    templateId: 'andrade-marketing',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#1e293b',
      fontFamily: 'helvetica',
      baseFontSize: 10,
      headingScale: 1.25,
      spacing: 'comfortable',
      headerStyle: 'accent-bar',
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Andrade Francisco',
          label: 'Especialista en Marketing Digital & Growth Lead',
          email: 'andrade@nexusmedia.com',
          phone: '+54 11 6390-4411',
          location: 'Buenos Aires, Argentina',
          linkedin: 'linkedin.com/in/andrade-francisco-mkt',
          website: 'andradefrancisco.marketing',
          photo: PRESET_AVATARS.andradeMarketing,
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Resumen profesional',
        visible: true,
        text:
          'Especialista en Marketing Digital y Growth con más de 7 años de experiencia diseñando estrategias de adquisición de alto rendimiento, optimización de embudos y analítica de datos. Historial comprobado de escalamiento de rentabilidad (ROAS) en e-commerce y generación de demanda B2B con gestión de presupuestos de gran escala.',
      },
      { id: uid(), type: 'experience', title: 'Experiencia profesional', visible: true, items: work },
      { id: uid(), type: 'education', title: 'Educación & certificaciones', visible: true, items: education },
      { id: uid(), type: 'skills', title: 'Competencias de marketing', visible: true, groups: skills },
      { id: uid(), type: 'projects', title: 'Casos y proyectos', visible: true, items: projects },
      { id: uid(), type: 'languages', title: 'Idiomas', visible: true, items: languages },
    ],
  };
}

/* =========================================================================
   8. JULIANA SILVA — Estudiante / Carrera Temprana (Preset 'juliana-student')
   Paleta: Teal / Slate Soft (#0f766e / #f1f5f9), sidebar gris y foco académico.
   ========================================================================= */
export function createJulianaStudentPreset(): Resume {
  const education: EducationItem[] = [
    {
      id: uid(),
      degree: 'Licenciatura en Comunicación Social & Marketing Digital',
      institution: 'UNIVERSIDAD BORCELLE',
      location: 'Buenos Aires, Argentina',
      start: d(2022, 3),
      end: null,
      current: true,
      description: 'Promedio académico 9.4/10. Coordinadora del Ciclo de Charlas de Innovación y Medios.',
    },
    {
      id: uid(),
      degree: 'Bachillerato Bilingüe en Humanidades & Ciencias Sociales',
      institution: 'COLEGIO SAN MARTÍN',
      location: 'Buenos Aires, Argentina',
      start: d(2017),
      end: d(2021),
      current: false,
      description: 'Graduada con honores y distinción académica. Certificado IGCSE de la Universidad de Cambridge.',
    },
  ];

  const work: WorkItem[] = [
    {
      id: uid(),
      position: 'Coordinadora de Comunicación y Voluntariado',
      company: 'ONG VERDE BENDITO',
      location: 'Buenos Aires, Argentina',
      start: d(2023, 4),
      end: null,
      current: true,
      summary: '',
      highlights: [
        'Redacción de notas de prensa, campañas de concientización y gestión integral de Instagram (+45% alcance orgánico).',
        'Coordinación logística y cobertura en vivo de jornadas comunitarias y voluntariado para más de 300 participantes.',
      ],
    },
    {
      id: uid(),
      position: 'Asistente de Contenidos Digitales (Pasantía)',
      company: 'Agencia Lumen Digital',
      location: 'Buenos Aires, Argentina',
      start: d(2023, 12),
      end: d(2024, 3),
      current: false,
      summary: '',
      highlights: [
        'Diseño de piezas gráficas y carruseles informativos para clientes de retail y gastronomía.',
        'Elaboración de reportes quincenales de métricas y engagement en Meta Business Suite.',
      ],
    },
  ];

  const skills: SkillGroup[] = [
    {
      id: uid(),
      name: 'Diseño & Contenidos',
      keywords: ['Canva Pro', 'Figma', 'Adobe Photoshop', 'CapCut', 'Meta Suite'],
    },
    {
      id: uid(),
      name: 'Productividad & Gestión',
      keywords: ['Google Workspace', 'Notion', 'Slack', 'Trello', 'Storytelling'],
    },
  ];

  const languages: LanguageItem[] = [
    { id: uid(), language: 'Español', level: 'Nativo' },
    { id: uid(), language: 'Inglés', level: 'Avanzado (C1 Cambridge)' },
    { id: uid(), language: 'Portugués', level: 'Intermedio (B1)' },
  ];

  const projects: ProjectItem[] = [
    {
      id: uid(),
      name: 'Podcast Universitario "Voces del Futuro"',
      url: 'https://spotify.com/voces-futuro',
      start: d(2023),
      end: null,
      current: false,
      summary: 'Creadora y conductora de podcast sobre tendencias en comunicación y cultura digital.',
      highlights: [],
    },
  ];

  return {
    id: uid(),
    documentName: 'CV Estudiante & Primer Empleo — Juliana Silva',
    updatedAt: now(),
    templateId: 'juliana-student',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#0f766e',
      fontFamily: 'plus-jakarta',
      baseFontSize: 10,
      headingScale: 1.25,
      spacing: 'comfortable',
      headerStyle: 'accent-bar',
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Juliana Silva',
          label: 'Estudiante',
          email: 'juliana.silva@estudiantes.edu.ar',
          phone: '+54 11 4821-9932',
          location: 'Buenos Aires, Argentina',
          linkedin: 'linkedin.com/in/julianasilva-comms',
          website: 'julianasilva.creativa.ar',
          photo: PRESET_AVATARS.julianaStudent,
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Sobre mí',
        visible: true,
        text:
          'Estudiante entusiasta y proactiva de Comunicación Social y Marketing en Universidad Borcelle. Con sólida formación académica, pasión por los medios digitales, redacción creativa y proyectos comunitarios. Busco aportar pensamiento analítico, iniciativa y rigor en pasantías y primeras experiencias profesionales.',
      },
      { id: uid(), type: 'education', title: 'Educación', visible: true, items: education },
      { id: uid(), type: 'languages', title: 'Idioma', visible: true, items: languages },
      { id: uid(), type: 'skills', title: 'Herramientas de software', visible: true, groups: skills },
      { id: uid(), type: 'experience', title: 'Voluntariado & Experiencia', visible: true, items: work },
      { id: uid(), type: 'projects', title: 'Proyectos', visible: true, items: projects },
    ],
  };
}

/* =========================================================================
   9. ALBERTO NAVARRO — Asesor Financiero & Tributario (Preset 'alberto-finance')
   Paleta: Deep Navy / Sky Blue (#1e3a5f / #38bdf8), header formal y 2 columnas.
   ========================================================================= */
export function createAlbertoFinancePreset(): Resume {
  const education: EducationItem[] = [
    {
      id: uid(),
      degree: 'Licenciatura en Economía & Finanzas',
      institution: 'UNIVERSIDAD BORCELLE',
      location: 'Buenos Aires, Argentina',
      start: d(2010),
      end: d(2014),
      current: false,
      description: 'Graduado con honores. Especialización en Mercado de Capitales y Finanzas Corporativas.',
    },
    {
      id: uid(),
      degree: 'Máster en Finanzas Corporativas (CFA Charterholder)',
      institution: 'Universidad del CEMA (UCEMA)',
      location: 'Buenos Aires, Argentina',
      start: d(2015),
      end: d(2017),
      current: false,
      description: 'Tesis aprobada con distinción: Modelos de cobertura cambiaria y optimización de riesgo en mercados emergentes.',
    },
  ];

  const work: WorkItem[] = [
    {
      id: uid(),
      position: 'ASESOR FINANCIERO & DIRECTOR DE M&A',
      company: 'Navarro & Asociados Capital',
      location: 'Buenos Aires, Argentina',
      start: d(2019, 3),
      end: null,
      current: true,
      summary: '',
      highlights: [
        'Lidero el equipo de análisis gestionando carteras de inversión institucional por más de 45M USD.',
        'Estructuré 6 operaciones de M&A y optimización de estructura de capital con ahorros fiscales de hasta un 22%.',
        'Implementé modelos de forecasting financiero en SAP y Power BI, reduciendo variaciones presupuestarias a menos del 2%.',
      ],
    },
    {
      id: uid(),
      position: 'ASESOR FISCAL & SENIOR TAX ANALYST',
      company: 'PricewaterhouseCoopers (PwC)',
      location: 'Buenos Aires, Argentina',
      start: d(2014, 5),
      end: d(2019, 2),
      current: false,
      summary: '',
      highlights: [
        'Auditorías fiscales integrales y valuación de activos para compañías multinacionales de energía y finanzas.',
        'Diseño de matrices de riesgo tributario bajo normas internacionales NIIF / IFRS.',
      ],
    },
  ];

  const skills: SkillGroup[] = [
    {
      id: uid(),
      name: 'Dominio Técnico & Herramientas',
      keywords: [
        'Contabilidad (95%)',
        'Asesoría financiera (90%)',
        'Hojas de cálculo (95%)',
        'Modelado DCF / LBO (85%)',
        'SAP Financials (80%)',
      ],
    },
  ];

  const languages: LanguageItem[] = [
    { id: uid(), language: 'Español', level: 'Nativo' },
    { id: uid(), language: 'Inglés', level: 'Bilingüe / Profesional (C2)' },
  ];

  return {
    id: uid(),
    documentName: 'CV Asesoría Financiera & M&A — Alberto Navarro',
    updatedAt: now(),
    templateId: 'alberto-finance',
    theme: {
      ...DEFAULT_THEME,
      accentColor: '#1e3a5f',
      fontFamily: 'plus-jakarta',
      baseFontSize: 10,
      headingScale: 1.25,
      spacing: 'comfortable',
      headerStyle: 'accent-bar',
    },
    sections: [
      {
        id: uid(),
        type: 'basics',
        title: 'Datos personales',
        visible: true,
        fields: {
          name: 'Alberto Navarro',
          label: 'ASESOR FINANCIERO',
          email: 'alberto.navarro@navarrocapital.com',
          phone: '+54 11 5590-1288',
          location: 'Buenos Aires, Argentina',
          linkedin: 'linkedin.com/in/alberto-navarro-cfa',
          website: 'navarrocapital.com.ar',
          photo: PRESET_AVATARS.albertoFinance,
        },
      },
      {
        id: uid(),
        type: 'summary',
        title: 'Mi Perfil',
        visible: true,
        text:
          'Asesor financiero y consultor tributario senior con más de 10 años de trayectoria liderando carteras de inversión corporativas, auditorías impositivas y valuación de empresas. Especialista en optimización de flujos de caja, cumplimiento fiscal riguroso y estructuración de fusiones y adquisiciones.',
      },
      {
        id: uid(),
        type: 'custom',
        title: 'Información',
        visible: true,
        items: [
          { id: uid(), heading: 'Carnet de conducir', value: 'B1 / B2 Profesional', url: '' },
          { id: uid(), heading: 'Disponibilidad para viajar', value: 'Inmediata nacional e internacional', url: '' },
          { id: uid(), heading: 'Residencia', value: 'Ciudad Autónoma de Buenos Aires', url: '' },
        ],
      },
      { id: uid(), type: 'languages', title: 'Idiomas', visible: true, items: languages },
      { id: uid(), type: 'experience', title: 'Experiencia laboral', visible: true, items: work },
      { id: uid(), type: 'education', title: 'Formación', visible: true, items: education },
      { id: uid(), type: 'skills', title: 'Herramientas', visible: true, groups: skills },
    ],
  };
}

/* =========================================================================
   Diccionario y Helper Universal getPresetByTemplateId
   ========================================================================= */

const PRESET_BUILDERS: Record<TemplateId, () => Resume> = {
  modern: () => {
    const r = createSampleResume();
    r.documentName = 'CV Moderna Visual — Martino Costigliolo';
    return r;
  },
  classic: () => {
    const r = createSampleResume();
    r.templateId = 'classic';
    r.theme.headerStyle = 'underline';
    r.documentName = 'CV Clásica Tradicional — Martino Costigliolo';
    return r;
  },
  minimal: () => {
    const r = createSampleResume();
    r.templateId = 'minimal';
    r.theme.headerStyle = 'simple';
    r.theme.spacing = 'relaxed';
    r.documentName = 'CV Minimalista Esencial — Martino Costigliolo';
    return r;
  },
  executive: () => {
    const r = createFranciscoCorporatePreset();
    r.templateId = 'executive';
    r.documentName = 'CV Alta Dirección & C-Level — Francisco Mercado';
    return r;
  },
  creative: () => {
    const r = createCatalinaUxPreset();
    r.templateId = 'creative';
    r.documentName = 'CV Creativa & Portafolio de Autor — Catalina Estévez';
    return r;
  },
  'tech-developer': () => {
    const r = createSampleResume();
    r.templateId = 'tech-developer';
    r.documentName = 'CV Ingeniería de Software & DevOps — Martino Costigliolo';
    const basics = r.sections.find((s) => s.type === 'basics');
    if (basics && 'fields' in basics) {
      basics.fields.photo = PRESET_AVATARS.techDeveloper;
    }
    return r;
  },
  'ats-compact': () => {
    const r = createSampleResume();
    r.templateId = 'ats-compact';
    r.theme.spacing = 'compact';
    r.documentName = 'CV ATS Estándar (1 Página) — Martino Costigliolo';
    return r;
  },
  'two-column-sidebar': () => {
    const r = createCommercialSampleResume();
    r.templateId = 'two-column-sidebar';
    r.documentName = 'CV Dos Columnas Clásica — Valentina Ríos';
    return r;
  },
  'editorial-serif': () => {
    const r = createEmiliaRetailPreset();
    r.templateId = 'editorial-serif';
    r.documentName = 'CV Editorial Serif & Académica — Emilia Ramírez';
    return r;
  },
  'catalina-ux': createCatalinaUxPreset,
  'carla-sales': createCarlaSalesPreset,
  'hortencia-audit': createHortenciaAuditPreset,
  'francisco-corporate': createFranciscoCorporatePreset,
  'emilia-retail': createEmiliaRetailPreset,
  'andrade-marketing': createAndradeMarketingPreset,
  'juliana-student': createJulianaStudentPreset,
  'alberto-finance': createAlbertoFinancePreset,
};

/**
 * Obtiene un CV preset completo, realista y validado para la plantilla seleccionada.
 */
export function getPresetByTemplateId(templateId: TemplateId): Resume {
  const builder = PRESET_BUILDERS[templateId] ?? PRESET_BUILDERS.modern;
  const resume = builder();
  // Aseguramos que el id sea único y el templateId coincida exactamente
  return {
    ...resume,
    id: uid(),
    templateId,
    updatedAt: now(),
  };
}
