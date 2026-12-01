# Reglas de Desarrollo para Agentes — Currito

Reglas del proyecto Currito (plataforma y editor de currículums de alta gama, open source, 100% privado y local).
Stack: Monorepo pnpm + Turborepo — `apps/currito` (React 19 + Vite + TypeScript + Zustand + @dnd-kit + Zod), `apps/landing` (Astro + View Transitions). Gestor de paquetes: pnpm (workspaces + turbo).

## Operaciones Destructivas, Git Seguro y Secretos (CRÍTICO)
- **Borrado de datos y archivos**: **PROHIBIDO** ejecutar cualquier proceso, script o comando de borrado destructivo (`Remove-Item`, `rm -rf`, borrado masivo de almacenamiento local/IndexedDB, formateo de carpetas, etc.) sin antes informarle al usuario de manera clara, explícita y detallada:
  1. Qué archivos, registros o datos específicos serán eliminados o modificados.
  2. Cómo se realizará el proceso técnicamente.
  3. Cuál es el impacto exacto y los riesgos asociados a la operación.
  Esperar siempre la aprobación explícita y afirmativa del usuario antes de ejecutar cualquier borrado. Sin excepciones.
- **Prohibición de reversión y stashing sin autorización en Git**: **PROHIBIDO** ejecutar `git checkout -- <file>`, `git restore <file>`, `git reset --hard`, `git clean -f` o cualquier comando de `git stash` (`stash`, `stash push/pop/drop/clear`) sin aprobación previa, explícita y afirmativa del usuario.
- **Prohibición de hardcodear secretos**: **PROHIBIDO** escribir API keys, tokens, contraseñas o credenciales en código fuente, scripts, tests, defaults o commits. Los secretos se leen exclusivamente de variables de entorno en runtime y el código debe fallar de forma explícita si faltan. Los `.env` locales nunca se commitean.
- **Encoding UTF-8 sin BOM (CERO Mojibake)**: Todos los archivos del repositorio deben guardarse en UTF-8 sin BOM. Prohibido introducir mojibake (acentos rotos tipo `Ã`, U+FFFD). Preferir edición incremental sobre reescrituras completas.

## Privacidad y Client-Side First (CRÍTICO)
- **100% Local y Privado**: Toda la información y currículums del usuario residen exclusivamente en su navegador (LocalStorage, IndexedDB o archivos locales JSON exportados). Cero telemetría invasiva o envío de datos sensibles a servidores de terceros sin consentimiento explícito.
- **Validación con Schemas Zod**: Todo el modelo de datos de CV (información personal, experiencia laboral, educación, proyectos, habilidades, secciones dinámicas) DEBE estar tipado y validado en runtime mediante schemas de Zod (`zod`).
- **Compatibilidad ATS (Applicant Tracking Systems)**: La estructura de marcado y los templates generados deben priorizar legibilidad semántica, jerarquía tipográfica estándar y compatibilidad de parseo ATS (sin textos ocultos, tablas anidadas confusas o caracteres inaccesibles).

## Calidad de UI, Visual Verification y Anti-AI Slop (CRÍTICO)
- **CERO AI Slop**: Queda estrictamente prohibido caer en clichés visuales genéricos de IA (tanto en `apps/currito` como en `apps/landing`):
  - NO usar gradientes púrpuras/fosforescentes ni fondos oscuros neón sin sentido funcional.
  - NO utilizar sombras difusas pesadas ni efectos "glow" chillones.
  - NO escribir microcopy o textos de marketing inflados ("supercharge your career with cutting-edge synergy"). Copy de UI neutral, directo y no conversacional.
  - NO apilar cards dentro de cards ni badges decorativos sin propósito de jerarquía real.
- **Diseño de Alta Gama**: Aplicar obligatoriamente `interface-design`, `anti-vibecoded`, `ux-laws`, `hallmark`, `high-end-visual-design` y `design-taste-frontend`: tipografía calibrada (Inter, Sora u otras fuentes sobrias con tracking/leading estricto), espaciado consistente (escala de 4px/8px), contraste intencional y paletas armónicas.
- **Reglas estrictas de interfaz y legibilidad (WCAG 2.1 / 2.2 AA)**:
  - Prohibido usar `alert()`, `confirm()` o `prompt()` nativos; usar modales o toasts propios.
  - Prohibido exponer identificadores técnicos (enums, slugs, IDs, payloads) sin traducir al usuario final.
  - Prohibido usar `text-[10px]` o `text-[11px]`; mínimo `text-xs` (12px) para badges/metadatos y `text-sm` (14px) para labels, descripciones y textos de ayuda, con contraste $\ge 4.5:1$ y touch targets $\ge 44\text{px}$.
  - Soporte completo de teclado, focus rings visibles (`focus-visible`) y atributos ARIA correctos.
- **Verificación Visual Obligatoria (Playwright / Browser)**: Al realizar cambios significativos en interfaces, modales, vistas previas de CV o layouts de landing, es **obligatorio** inspeccionar visualmente el resultado en navegador para comprobar alineación, jerarquía, ausencia de overflow y estética de alta gama.

## Estandarización de Componentes React & Arquitectura (CRÍTICO)
- **SOLID y SRP obligatorios (Cero Monolitos)**: Todo componente que supere ~200 líneas o maneje múltiples responsabilidades debe desacoplarse en Smart Orchestrator + Custom Hooks (`/hooks`) + Dumb Components (`/components`).
- **Límites de archivo y limpieza**: Páginas/TSX máximo 500 líneas, Custom Hooks máximo 300 líneas. Prohibido crear archivos de backup (`*_new.*`, `*.backup.*`, `*.orig`).
- **Tipado defensivo y safe access**: Prohibido asumir estructuras de datos sin verificar tipos. Usar optional chaining y fallbacks seguros en formateos y colecciones para evitar runtime crashes.
- **Checklist previo al commit en frontend (`react-solid-rules`)**: (1) `grep` de referencias ejecutado, (2) sin exports, componentes ni rutas muertas u huérfanas, (3) sin lógica ni copy duplicado.
- **Gestión de Estado con Zustand**: Stores atómicos, modulares y selectores precisos para evitar re-renders innecesarios (`apps/currito/src/store/`).
- **Drag & Drop Robusto (@dnd-kit)**: La reordenación de secciones y elementos de CV debe implementar `@dnd-kit/core` y `@dnd-kit/sortable` con soporte accesible para mouse, touch y teclado.
- **Rendimiento React**: Aplicar `vercel-react-best-practices` (memoización selectiva, carga perezosa de vistas secundarias, optimización de bundles).

## Animaciones de UI y Microinteracciones (CRÍTICO)
- **Transiciones completas de entrada y salida**: TODOS los elementos que aparecen/desaparecen (modales, drawers, dropdowns, popovers, tooltips, toasts, disclosures con `aria-expanded`) DEBEN animar apertura Y cierre. Prohibido usar early returns síncronos (`if (!isOpen) return null;`) que aborten la animación de salida.
- **Bloqueo de scroll y z-index**: Al abrir un modal o drawer, bloquear el scroll del body y restaurarlo al cerrar. Mantener jerarquía estricta de z-index (submodales > modales > overlays base).
- Respetar SIEMPRE las preferencias del usuario respecto a movimiento reducido (`prefers-reduced-motion` / `motion-reduce:transition-none`).
- En landing pages (`apps/landing`), usar animaciones de scroll sobrias y View Transitions de Astro sin bloquear la interacción.

## Skills de Calidad OBLIGATORIAS según Contexto

Si el contexto aplica, **CARGAR OBLIGATORIAMENTE la skill ANTES de escribir código, diseñar UI o ejecutar git**.

| Contexto | Skill | ¿Cuándo cargar? |
|---|---|---|
| Identidad visual y prevención de UI genérica | `anti-vibecoded` | **MANDATORIA** al diseñar o modificar componentes visuales y temas |
| Diseño de pantallas, layouts y paneles | `interface-design` | **MANDATORIA** al estructurar y diseñar pantallas, editores o landing |
| Leyes de UX y ergonomía cognitiva | `ux-laws` | **MANDATORIA** al diseñar flujos, jerarquías, formularios y CTAs |
| Calidad y sello de producto (craft) | `hallmark` | **MANDATORIA** al diseñar o auditar pantallas clave y landing |
| Accesibilidad web y contraste (WCAG 2.1/2.2) | `accessibility` | **MANDATORIA** al implementar formularios, navegación por teclado o contrastes |
| Depuración y limpieza de textos/copys de IA | `no-ai-slop`, `stop-slop` | Al redactar o revisar textos, landing copy, placeholders y mensajes |
| Frontend y dirección estética de alta fidelidad | `design-taste-frontend`, `frontend-design` | Al diseñar o reestructurar pantallas, editores o landing |
| Reglas de diseño premium y acabados visuales | `high-end-visual-design` | Al definir tipografía, espaciados, bordes y paletas de color |
| Inteligencia y auditoría exhaustiva de UI/UX | `ui-ux-pro-max`, `web-design-guidelines` | Al construir o auditar flujos interactivos, formularios y componentes |
| Auditoría y mejoras de animaciones/motion | `improve-animations` | Al implementar o refactorizar microinteracciones, drag & drop y modales |
| Arquitectura React, Hooks y Rendimiento | `react-solid-rules`, `vercel-react-best-practices` | **MANDATORIA** al crear o refactorizar componentes React y stores Zustand |
| Copywriting de landing y conversión | `copywriting` | Al redactar títulos, CTAs y secciones de la landing page |
| Commits / Git / Staging granular | `git-commit-rules` | **MANDATORIA** antes de realizar cualquier staging y commit |

> [!IMPORTANT]
> **Regla de Carga Conjunta para Diseño y UI/UX**: `interface-design`, `anti-vibecoded`, `accessibility`, `ux-laws` y `hallmark` se activan y se inyectan **SIEMPRE juntas** en cualquier tarea o sub-agente de UI/frontend (tanto en `apps/currito` como en `apps/landing`). No deben cargarse en scripts ni tareas puras de tooling/git para no inflar el contexto.

## Reglas de Sub-agentes, Inyección de Skills y Git (CRÍTICO)
- **Inyección Mandatoria de Skills en Sub-agentes**: Al lanzar sub-agentes para tareas de ejecución (código, UI, tests, git), el orquestador DEBE auto-inyectar SIEMPRE las referencias de skills correspondientes (`SKILL: Load ... before starting`), incluyendo obligatoriamente `git-commit-rules` para cualquier operación de staging y commit.
- **Reglas de Git y Commits**: Queda **estrictamente prohibido** ejecutar `git add .` a ciegas. Todo staging debe ser granular, atómico y verificado archivo por archivo siguiendo `git-commit-rules`.
- Commits en formato **Conventional Commits** (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `perf:`...).
- **PROHIBIDO** agregar cualquier mención de IA o atribución ("Co-Authored-By", "Generated by AI", etc.) en los commits o en el código fuente.

## Verificación de Calidad y Pre-flight Checks
- Antes de dar por finalizada cualquier tarea o entrega de código:
  1. Ejecutar typecheck: `pnpm typecheck` (o `pnpm --filter currito typecheck`).
  2. Ejecutar smoke tests o tests unitarios si aplican: `pnpm --filter currito smoke`.
  3. Verificar build sin errores: `pnpm build`.
