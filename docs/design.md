# Sistema de Diseño y Arquitectura Visual — Currito
## Experiencia Canva Vibrante & Editorial (Craftsmanship + ATS Compliance)

Documento normativo y guía de arquitectura visual, tokens, microinteracciones, renderizado de miniaturas reales y accesibilidad para **Currito**, la plataforma y editor de currículums 100% privada, local y de alta gama.

---

## 1. Principios Fundamentales de Diseño

### 1.1 Craftsmanship, Sensación Táctil & Micro-Elevación Háptica
- **Latencia cero percibida:** Toda acción del usuario (cambio de tipografía, reordenamiento de secciones vía drag & drop, ajuste de márgenes) se refleja instantáneamente en el viewport sin bloqueos ni saltos de layout (CLS < 0.02).
- **Feedback táctil analógico:** Los botones y tarjetas responden a la interacción física con transiciones sutiles (`scale(0.97)` en `:active`, elevación de `-4px` a `-6px` en `:hover`), recreando la sensación de manipular papel y materiales reales de papelería fina.
- **Controles nativos estilizados:** Sliders, selects y switches cuentan con diseño propio de la plataforma (tokens CSS de la aplicación), eliminando las inconsistencias y fealdades de controles de formulario por defecto del navegador.

### 1.2 Principio Fundamental: Previews Reales vs. Placeholders Esquemáticos
> [!IMPORTANT]
> **PROHIBICIÓN DE WIREFRAMES ESQUEMÁTICOS (ANTI-AI SLOP)**
> Las tarjetas de "Seguir diseñando" y "Plantillas para vos" **NUNCA** deben renderizarse como wireframes abstractos con barras negras, grises o rectángulos genéricos de baja fidelidad.
> **Cada miniatura debe mostrar el documento real vivo en micro-escala:**
> - Tipografía real (fuentes, tamaños relativos, interletrado e interlineado idénticos al PDF).
> - Fotografía real del candidato o preset demo de alta calidad.
> - Layout, columnas, divisores y colores de acento exactos del tema.
> - Datos reales de experiencia, educación, badges de habilidades y certificados.
> El usuario debe ver exactamente cómo lucirá su currículum impreso antes de hacer un solo clic.

### 1.3 Hero Radiante & Experiencia Canva Vibrante
- La interfaz de bienvenida y catálogo adopta una atmósfera cálida, acogedora y estimulante que aleja a Currito de la aridez corporativa tradicional:
  - **Degradado ambiental multicapa:** `mint -> lavanda -> violeta -> perla` con iluminación difusa.
  - **Controles en píldora (`rounded-full`):** Selectores y barra de búsqueda flotante con glassmorphism (`backdrop-filter: blur(8px)`).
  - **Sombras cromáticas volumétricas:** Iconografía de categorías con halos de color reactivos basados en el tono del propio icono.
  - **Tarjetas `rounded-2xl`:** Elevación progresiva con bordes sutiles de alta definición (`border: 1px solid rgba(226, 232, 240, 0.85)`).

### 1.4 ATS Compliance First (Garantía de Parseo Automatizado)
- **Semántica HTML limpia y estructurada:** Encabezados `<h1>`-`<h3>`, párrafos reales, listas `<ul>`/`<li>`, flujo de lectura lógico y lineal para lectores ópticos y parsers de RRHH (sin textos incrustados en canvas o imágenes).
- **Tipografías estándar seguras:** Catálogo de fuentes con excelente legibilidad y compatibilidad universal (Helvetica, Arial, Calibri, Roboto, Georgia, Times New Roman, Plus Jakarta Sans, Inter, Merriweather, Playfair Display).
- **Separación estricta de capas:** Capa visual de presentación separada de la estructura de datos accesible.

### 1.5 Privacidad Absoluta y Client-Side First (100% Local)
- Cero servidores, cero telemetría invasiva, cero bases de datos remotas.
- Persistencia inmediata en `localStorage` / `IndexedDB` mediante Zustand persist con validación y auto-reparación vía schemas de Zod.

---

## 2. Tokens de Color y Atmósfera Visual

### 2.1 Degradado Ambiental del Hero (Atmosphere Mesh)
El fondo del Hero principal utiliza un degradado angular rico y luminoso que genera profundidad sin sobrecargar el contraste de lectura:

```css
:root {
  /* Canva Radiant Hero Mesh */
  --hero-gradient: linear-gradient(
    135deg,
    rgba(167, 243, 208, 0.45) 0%,   /* Mint Soft */
    rgba(216, 180, 254, 0.50) 45%,  /* Lavanda Dulce */
    rgba(129, 140, 248, 0.35) 75%,  /* Violeta Índigo */
    rgba(243, 232, 255, 0.60) 100%  /* Perla / Blush */
  );
  --hero-border: rgba(255, 255, 255, 0.75);
  --hero-shadow: 0 10px 30px -10px rgba(129, 140, 248, 0.25), 0 4px 12px rgba(0, 0, 0, 0.02);
}
```

### 2.2 Paleta Neutra y Superficies de Interfaz

| Token | Hex / Valor | Rol de Diseño |
|---|---|---|
| `--ui-bg` | `#f8fafc` (Slate 50) | Fondo global del canvas de la aplicación |
| `--ui-surface` | `#ffffff` | Fondo de tarjetas, hojas A4, paneles y modales |
| `--ui-surface-subtle` | `#f1f5f9` (Slate 100) | Fondos de inputs, chips inactivos y sidebars suaves |
| `--ui-border` | `#e2e8f0` (Slate 200) | Bordes estructurales de tarjetas, divisores y celdas |
| `--ui-border-strong` | `#cbd5e1` (Slate 300) | Bordes de inputs en hover y tarjetas inactivas |
| `--ui-border-focus` | `#6366f1` (Indigo 500) | Anillo de enfoque y activación de campos |
| `--ui-text-primary` | `#0f172a` (Slate 900) | Jerarquía máxima de títulos, nombres y headings (contraste > 14:1) |
| `--ui-text-secondary` | `#475569` (Slate 600) | Subtítulos, metadatos y labels de apoyo (contraste > 5.5:1) |
| `--ui-text-muted` | `#94a3b8` (Slate 400) | Placeholders, separadores e indicadores secundarios |

### 2.3 Sistema de Sombras Cromáticas para Categorías (12 Botones Circulares)
Cada categoría del Hero cuenta con un botón circular (48px-52px) dotado de un color propio y una sombra cromática reactiva (`box-shadow` teñida con el color del acento):

| Categoría | Icono Lucide | Color Fondo | Clase Sombra Cromática | Box-Shadow Token |
|---|---|---|---|---|
| **Plantillas (All)** | `LayoutTemplate` | `#8b5cf6` (Violet) | `.canva-icon-shadow-violet` | `0 6px 16px -2px rgba(139, 92, 246, 0.45)` |
| **Tech & Dev** | `Code2` | `#3b82f6` (Blue) | `.canva-icon-shadow-blue` | `0 6px 16px -2px rgba(59, 130, 246, 0.45)` |
| **Ejecutivo** | `Briefcase` | `#f97316` (Orange) | `.canva-icon-shadow-orange` | `0 6px 16px -2px rgba(249, 115, 22, 0.45)` |
| **Creativo** | `Palette` | `#ef4444` (Red) | `.canva-icon-shadow-red` | `0 6px 16px -2px rgba(239, 68, 68, 0.45)` |
| **100% ATS** | `FileCheck` | `#10b981` (Emerald) | `.canva-icon-shadow-emerald` | `0 6px 16px -2px rgba(16, 185, 129, 0.45)` |
| **2 Columnas** | `Columns2` | `#06b6d4` (Cyan) | `.canva-icon-shadow-cyan` | `0 6px 16px -2px rgba(6, 182, 212, 0.45)` |
| **Editorial** | `BookOpen` | `#7c3aed` (Purple) | `.canva-icon-shadow-purple` | `0 6px 16px -2px rgba(124, 58, 237, 0.45)` |
| **Marketing** | `TrendingUp` | `#2563eb` (Blue Deep) | `.canva-icon-shadow-blue-deep` | `0 6px 16px -2px rgba(37, 99, 235, 0.45)` |
| **Comercial** | `ShoppingBag` | `#ec4899` (Pink) | `.canva-icon-shadow-pink` | `0 6px 16px -2px rgba(236, 72, 153, 0.45)` |
| **Warm Sand** | `Sun` | `#f59e0b` (Amber) | `.canva-icon-shadow-amber` | `0 6px 16px -2px rgba(245, 158, 11, 0.45)` |
| **Importar JSON** | `Upload` | `#64748b` (Slate) | `.canva-icon-shadow-slate` | `0 6px 16px -2px rgba(100, 116, 139, 0.35)` |
| **Más Filtros** | `MoreHorizontal` | `#94a3b8` (Slate Light) | `.canva-icon-shadow-slate-light` | `0 6px 16px -2px rgba(148, 163, 184, 0.35)` |

### 2.4 Elevación y Sombras de Tarjetas (`rounded-2xl`)

```css
:root {
  --canva-card-radius: 16px;
  --canva-card-border: 1px solid rgba(226, 232, 240, 0.85);
  --canva-card-shadow: 
    0 1px 3px rgba(15, 23, 42, 0.04),
    0 6px 16px -4px rgba(15, 23, 42, 0.06);
  --canva-card-shadow-hover: 
    0 12px 32px -6px rgba(15, 23, 42, 0.12),
    0 4px 12px -2px rgba(15, 23, 42, 0.04);
}
```

---

## 3. Tipografía y Jerarquía Visual

### 3.1 Tipografía de Interfaz (UI)
- **Familia Primaria:** `Plus Jakarta Sans`, `Inter`, `-apple-system`, `BlinkMacSystemFont`, `sans-serif`.
- **Escala de Tamaños en Dashboard:**
  - **Hero Title:** `clamp(1.85rem, 3.4vw, 2.45rem)`, peso `800` (ExtraBold), tracking `-0.03em`, color `#3730a3`.
  - **Hero Subtitle:** `0.95rem` (15.2px), peso `400` (Regular), tracking normal, color `#475569`.
  - **Section Title ("Seguir diseñando", "Plantillas para vos"):** `1.15rem` (18.4px), peso `800`, tracking `-0.02em`, color `#0f172a`.
  - **Card Title (Nombre del documento/plantilla):** `0.875rem` (14px), peso `700`, color `#1e293b`.
  - **Card Meta (Fecha, tamaño A4, candidato):** `0.75rem` (12px), peso `500`, color `#64748b`.
  - **Pill / Badge Text:** `0.75rem` - `0.82rem`, peso `600` / `700`.

### 3.2 Tipografía del Documento A4 (Impresión y PDF)
Escala tipográfica proporcional calibrada en puntos (`pt`), con renderizado SVG y web fonts seguras:
- **Nombre Principal:** `18pt` - `24pt`, peso `700` / `800`.
- **Puesto / Título Profesional:** `11pt` - `13pt`, peso `600`.
- **Encabezados de Sección:** `10pt` - `12pt`, peso `700`, con mayúsculas sostenidas (`uppercase`) y tracking `0.05em`.
- **Cuerpo / Párrafos de Experiencia:** `9.5pt` - `10.5pt`, peso `400` / `500`, interlineado `1.42` - `1.48`.
- **Metadatos (Fechas, Ciudades):** `8.5pt` - `9pt`, peso `500` / `italics`.

---

## 4. Arquitectura de Renderizado: Miniaturas Reales (Real Rendered Thumbnails)

Para eliminar los wireframes abstractos y asegurar que cada tarjeta del dashboard sea una obra visual terminada, Currito implementa el motor **Real Rendered Thumbnails**:

```
+-----------------------------------------------------------------------+
| RealResumeThumbnail Container (Aspect Ratio 210:297 / A4 Standard)     |
| [overflow: hidden, user-select: none, pointer-events: none]           |
|                                                                       |
|   +---------------------------------------------------------------+   |
|   | Virtual A4 Document Viewport (794px × 1123px @ 96DPI)         |   |
|   | CSS Transform: scale(0.26) / transform-origin: 0 0            |   |
|   |                                                               |   |
|   |   <TemplateRenderer resume={realResumeDataOrPreset} />        |   |
|   |   - Foto real con marco y border-radius                       |   |
|   |   - Tipografía exacta en puntos (pt) / fuentes aplicadas      |   |
|   |   - Barras de skills, timelines, badges e iconos reales       |   |
|   |   - Colores de tema y paletas de acento vivas                 |   |
|   +---------------------------------------------------------------+   |
+-----------------------------------------------------------------------+
```

### 4.1 Especificación Técnica del Componente `RealResumeThumbnail`
- **Dimensiones Virtuales:** Hoja A4 estándar de `794px` de ancho × `1123px` de alto (equivalente a 210mm × 297mm a 96 DPI).
- **Cálculo de Escala Dinámico:**
  - En grid de 4 columnas (desktop ancho ~200px por tarjeta): `scale = 200 / 794 ≈ 0.252`.
  - En carrusel de recientes (ancho ~180px): `scale = 180 / 794 ≈ 0.226`.
  - En modal de plantillas (ancho ~260px): `scale = 260 / 794 ≈ 0.327`.
- **Aislamiento de Rendimiento:**
  - Propiedad CSS `contain: strict;` o `contain: layout style paint;` para evitar recálculos en el árbol DOM del dashboard.
  - `pointer-events: none;` para garantizar que la tarjeta capture todos los clics y hovers sin interferencia de enlaces internos.
  - Memoización (`React.memo`) con comparación de `resume.updatedAt` y `resume.theme` para evitar re-renders innecesarios en segundo plano.

---

## 5. Nuevas Plantillas de Alta Demanda Visual

Para responder a las demandas del mercado laboral actual y enriquecer la galería con diseños de alta calidad visual, se incorporan dos nuevos templates insignia:

### 5.1 `juliana-student` (Estudiante / Primer Empleo / Carrera Temprana)
- **Arquetipo:** Ideal para universitarios, recién graduados, becarios o perfiles en transición de carrera con énfasis en educación, proyectos y habilidades blandas.
- **Estructura:**
  - **Sidebar Izquierdo Gris Suave (`#f1f5f9` / `#e2e8f0`):**
    - Foto vertical enmarcada (`aspect-ratio: 3/4` o circular con borde sutil).
    - Datos de contacto claros con micro-iconos limpios.
    - Sección de Habilidades destacadas con pills o barras sutiles.
    - Idiomas con indicadores de nivel.
  - **Columna Principal Derecha:**
    - Título `JULIANA SILVA` en tipografía sans-serif limpia con tracking amplio, seguido de `Estudiante de Comunicación / Marketing`.
    - Resumen del Perfil breve y enfocado en objetivos profesionales.
    - Sección destacada de **Educación y Formación** (Universidad, honores, cursos).
    - Sección de **Experiencia / Voluntariado / Prácticas Profesionales**.
    - Proyectos Académicos y Logros.

### 5.2 `alberto-finance` (Finanzas / Asesor Tributario / Corporativo Senior)
- **Arquetipo:** Diseñado para consultores financieros, auditores, contadores, banqueros, directores de operaciones y asesores corporativos de alto nivel.
- **Estructura:**
  - **Header Superior Deep Navy (`#0f172a` / `#1e293b` a sangre):**
    - Fondo oscuro con contraste blanco inmaculado.
    - Nombre `Alberto Navarro` en mayúsculas sobrias con subtítulo `ASESOR FINANCIERO & TRIBUTARIO` en acento dorado suave o cian corporativo.
    - Fotografía formal de traje con marco circular blanco de `3px`.
    - Contacto horizontal en una sola línea con separadores elegantes.
  - **Layout de 2 Columnas Asimétricas:**
    - **Columna Lateral Izquierda (Fondo Gris Claro `#f8fafc`):** Competencias analíticas, herramientas financieras (Excel Avanzado, SAP, Bloomberg, PowerBI) con barras de porcentaje o nivel, idiomas y certificaciones (CFA, CPA).
    - **Columna Central Derecha:** Historial laboral estructurado cronológicamente con viñetas de logros cuantificables (ROE, EBITDA, optimizaciones impositivas, reducción de costes).

---

## 6. Especificaciones de Microinteracciones y Motion

### 6.1 Curvas de Aceleración Estándar (Design System Tokens)

```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);       /* Transiciones elásticas suaves */
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);  /* Movimientos simétricos */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* Rebote sutil de botones */
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);    /* Paneles laterales */
}
```

### 6.2 Comportamiento de Hover y Elevación en Tarjetas
- **Tarjetas de CV (`.canva-a4-card`):**
  - Estado Reposo: `transform: translateY(0); box-shadow: var(--canva-card-shadow);`.
  - Estado Hover: `transform: translateY(-5px); box-shadow: var(--canva-card-shadow-hover); border-color: rgba(99, 102, 241, 0.3); transition: all 220ms var(--ease-out);`.
  - Botón "Personalizar / Editar" en hover: Se despliega mediante un fade-in con micro-desplazamiento vertical (`translateY(8px) -> translateY(0)` en `180ms`).

### 6.3 Accesibilidad de Movimiento (`prefers-reduced-motion`)
Todo efecto de escala, traslación o animación de entrada colapsa a `0ms` instantáneamente si el usuario lo requiere:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 7. Checklist de Calidad y Anti-AI Slop

1. **Cero Wireframes Abstractos:** Toda tarjeta de selección de plantilla o documento reciente renderiza el documento real a microescala.
2. **Cero Degradados Chillones o Sombras Pesadas:** Paletas calibradas, colores ambientales suaves y sombras cromáticas teñidas con el tono del elemento.
3. **Cero Textos Inflados de IA:** Microcopy directo, empático y profesional en español rioplatense o estándar internacional sin clichés ("supercharge your career").
4. **Accesibilidad WCAG 2.1 AA:** Contraste mínimo de 4.5:1 para texto normal, navegación 100% por teclado con `:focus-visible` destacado y soporte de lectores de pantalla con atributos ARIA semánticos.
