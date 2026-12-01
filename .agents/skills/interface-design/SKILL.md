---
name: interface-design
description: This skill is for interface design — dashboards, admin panels, apps, tools, and interactive products. NOT for marketing design (landing pages, marketing sites, campaigns).
metadata:
  author: equarys
  version: "1.0.0"
---

# Interface Design

Build interface design with craft and consistency.

## Scope

**Use for:** Dashboards, admin panels, SaaS apps, tools, settings pages, data interfaces.

**Not for:** Landing pages, marketing sites, campaigns. Redirect those to `/frontend-design`.

---

# Project Integration

For this repository, this skill must work **together with** `AGENTS.md` (repo root), not replace it.

When the task involves frontend, UI, UX, dashboards, admin panels, forms, modals, settings pages, data views, or interactive product surfaces, this skill should treat the project rules as hard constraints and apply its design judgment **inside** those limits.

## Project-Specific Constraints

Before proposing or implementing UI in this project, also enforce:

- Always apply and enforce the cognitive laws, Gestalt perception principles, Norman's everyday design principles, Krug's usability laws, and Nielsen's 10 heuristics detailed in [`.agents/skills/ux-laws/SKILL.md`](../ux-laws/SKILL.md).
- Always consult and enforce the rules in [`.agents/skills/anti-vibecoded/SKILL.md`](../anti-vibecoded/SKILL.md) before proposing or implementing UI, to avoid generic “vibecoded” design patterns.

- No `alert()`, `confirm()`, or `prompt()`. Use custom modals or toasts.
- In QuickCashierMode, all modals must use `createPortal`.
- Always verify modal `z-index` against the parent container before choosing values.
- Block `document.body` scroll when overlays/modals are open, and restore it on close.
- **Animaciones Adaptativas Obligatorias de Apertura y Cierre (Entry & Exit)**:
  - Todo componente modal, bottomsheet, drawer u overlay DEBE contar obligatoriamente con animaciones de apertura (Entry) Y de cierre (Exit).
  - Es mandatorio verificar que cuente con AMBAS animaciones y que la animación de cierre no se interrumpa abruptamente (evitando cierres o desmontajes sin transición).
  - **Estrategia Adaptativa Híbrida (Mobile vs Desktop)**:
    - **En Mobile y Tablets (`< 768px`)**: Se debe utilizar Framer Motion (`LazyMotion` + `AnimatePresence` + resortes elásticos / gestos táctiles de arrastre).
    - **En Desktop (`>= 768px`)**: Se deben utilizar animaciones 100% Tailwind CSS aceleradas por GPU (`animate-in`, `animate-out`, `fade-in`, `fade-out`, `zoom-in-95`, `zoom-out-95`), garantizando 0 KB de Framer Motion en el runtime de escritorio y 0% de sobrecarga de CPU.
  - **Uso Obligatorio del Orquestador Adaptativo (`AdaptiveOverlay`)**:
    - Se debe utilizar la suite de orquestadores (`AdaptiveModal`, `AdaptiveBottomSheet`, `AdaptiveDrawer` en `apps/dashboard/src/components/ui/AdaptiveOverlay/`) para que un mismo componente se renderice automáticamente con la estrategia CSS en Desktop o con Framer Motion en Mobile según el dispositivo del usuario.
- Do not use native `<select>` controls. Build custom selectors consistent with the system.
- Numeric inputs must allow temporary empty state, have no spinners, and should not force `0` as default.
- Monetary inputs must format live with thousands separators and keep a clean numeric internal value.
- Data screens must include `loading`, `error`, and `empty` states.
- Respect the existing product UI before proposing redesign. If the user did not explicitly request redesign, preserve the current layout and interaction model.
- Follow the `British Racing Green Metallic` design system and prefer project utility classes over hardcoded values.

### Gate Obligatorio de Legibilidad, Contraste y Accesibilidad (WCAG 2.1 AA — INNEGOCIABLE)

Toda pantalla, formulario, modal, drawer y componente interactivo DEBE respetar [`.agents/skills/accessibility/SKILL.md`](../accessibility/SKILL.md) y superar obligatoriamente las siguientes reglas antes de entregarse:

- **Escala Tipográfica Mínima**:
  - Prohibido usar `text-[10px]` o `text-[11px]` en cualquier elemento de UI. El tamaño mínimo absoluto en todo el sistema para badges o metadatos terciarios es `text-xs` (12px).
  - Labels de formularios, títulos de opciones, descripciones de tarjetas interactivas (`role="radio"`, opciones de drawers/modales), textos de ayuda principales y botones DEBEN usar como mínimo `text-sm` (14px) con `leading-relaxed` en bloques multilínea. Prohibido usar `text-xs` en descripciones de opciones o subtítulos de tarjetas.
- **Contraste de Texto y No-Texto (WCAG 1.4.3 y 1.4.11)**:
  - Texto normal (`< 18px`): ratio de contraste mínimo **4.5:1**. Prohibido usar `--text-muted` para textos informativos, labels o descripciones (usar `--text-primary` para títulos/labels y `--text-secondary` para descripciones/ayudas).
  - Placeholders de inputs: usar `placeholder:text-[var(--text-secondary)]/75`, nunca `--text-muted` deslavado.
  - Bordes de inputs, botones secundarios y tarjetas seleccionables (`role="radio"`, checkboxes): ratio mínimo **3:1** o token de borde visible (`border-[var(--border-default)]`, nunca depender solo de `border-[var(--border-subtle)]` en controles de formulario). Los estados seleccionados deben diferenciarse por grosor (`border-2`) + indicador semántico/badge sólido, nunca solo por color.
- **Áreas Táctiles (Touch Targets WCAG 2.5.5)**:
  - Todo botón, radio card, checkbox con label, tab o acción secundaria DEBE tener un área interactiva mínima de `44×44px` (`min-h-[44px]`). Prohibido crear botones compactos de `py-1` / `py-1.5` con `text-xs`.
- **Semántica y Teclado**:
  - Grupos de selección custom deben exponer `role="radiogroup"` + `aria-label` y opciones con `role="radio"` + `aria-checked`.
  - Todo control interactivo debe tener `focus-visible:ring-2` con `focus-visible:ring-offset-2`.

### Convenciones Visuales Adicionales

- Prefer Lucide icons over emojis.
- Keep cognitive load low: reuse existing visual conventions before inventing new ones.
- Show product names as `product_name`; brand stays internal for search/filtering.
- **Badges e Insignias Sólidas**: Los badges e insignias de estado/categoría deben tener obligatoriamente un color de fondo SÓLIDO con texto de alto contraste (nunca colores pasteles translúcidos o lavados estilo `bg-blue-50 text-blue-600`).
- **Responsive Overlays**: For screen widths < 768px, action menus/forms must use Portal-injected BottomSheets with drag-to-close handles. For width >= 768px, use modals or drawers. Centered fixed modals are forbidden on mobile. Use `AdaptiveOverlay` suite to orchestrate this automatically.
  - **Las 4 Reglas Doradas de BottomSheets y Overlays**:
    1. **Garantía de Animación de Salida y Prohibición de Early Return**: Prohibido hacer `if (!isOpen) return null;` o `{isOpen && <Modal />}` en el wrapper o componente padre que desmonte `<AnimatePresence>` antes de completar el `exit={{ y: '100%' }}` (slide-down). El componente modal debe renderizar siempre `<AdaptiveBottomSheet>` / `<AdaptiveModal>` / `<MobileMotionSheet>` pasando la prop `isOpen={isOpen}`, dejando que `<AnimatePresence>` o la máquina de estados controle el ciclo de vida y desmonte el componente únicamente al terminar la transición.
    2. **Arrastre Nativo Directo e Inmunidad al Scroll Interno**: Se debe habilitar el drag directo nativo en `<m.div drag="y" dragSnapToOrigin={true} dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.8 }} onDragEnd={handleDragEnd}>`. Para asegurar que el scroll interno funcione a 120Hz sin secuestrar el gesto del modal, se debe agregar `onPointerDown={(e) => e.stopPropagation()}` y `touch-pan-y overscroll-contain` en el contenedor con scroll (`flex-1 min-h-0 overflow-y-auto`) y en el pie de página (`footer`), permitiendo que cualquier arrastre en la cabecera, Drag Handle o fondos cierre el BottomSheet con 100% de confiabilidad.
    3. **Safe-Area Inset y Viewport Estable Anti-Compresión (Anti-Teclado Virtual)**:
       - **HTML / Viewport**: `<meta name="viewport" ...>` debe incluir `interactive-widget=overlays-content` para que el teclado virtual se superponga sobre el layout sin comprimir el viewport.
       - **CSS / Componentes**: Todo BottomSheet DEBE usar `100svh` (`h-[calc(100svh-16px)]` y `max-h-[calc(100svh-16px)]`) en lugar de `dvh` para mantener la altura totalmente estable al desplegarse el teclado virtual en Android/iOS, evitando compresión del modal o saltos bruscos del footer.
       - **Safe Area**: Utilizar `pb-[calc(1rem+env(safe-area-inset-bottom,0px))]` en pies de página para evitar que la barra de inicio de iOS/Android tape botones de acción o inputs.
    4. **Manejo Estándar de Teclado Virtual (Keyboard-Aware Scroll)**:
       - **Prohibición de compresión/deformación**: Prohibido comprimir o deformar modales con `dvh` o `adjustResize`. El viewport debe permanecer estable en `100svh` con `interactive-widget=overlays-content`.
       - **Uso Obligatorio de `useKeyboardAwareScroll`**: Todo contenedor scrolleable interno (`flex-1 min-h-0 overflow-y-auto`) de un BottomSheet, Drawer o Modal móvil DEBE integrar el hook canónico `useKeyboardAwareScroll`.
       - **Auto-centrado de inputs**: Al recibir foco un `<input>`, `<textarea>` o `<select>`, se debe auto-centrar suavemente mediante `activeElement.scrollIntoView({ behavior: 'smooth', block: 'center' })` con un retardo de ~80ms para esperar la apertura del viewport.
       - **Padding dinámico inferior**: Inyectar `keyboardPaddingBottom` (`paddingBottom: ${keyboardPaddingBottom}px`) en el contenedor scrolleable cuando el teclado virtual esté visible, permitiendo scrollear todos los campos por encima del teclado manteniendo cabecera y footer perfectamente anclados.
- **OBLIGATORIEDAD DEL THEME SYSTEM**: Prohibido usar colores estáticos o escalas de Tailwind fijas (`bg-gray-100`, `text-slate-600`, `bg-emerald-50`, `border-amber-100`). TODO contenedor, texto, aviso, badge o elemento decorativo DEBE utilizar variables semánticas del Theme System de Equarys (`var(--bg-surface)`, `var(--surface-1)`, `var(--surface-2)`, `var(--text-primary)`, `var(--text-secondary)`, `var(--text-muted)`, `var(--border-default)`, `var(--metallic-green)`, etc.) para adaptarse a Light/Dark Mode y cualquier tema activo (Ocean, Monokai, Esmerald, etc.).
- **Zero Scrollbar Shift y Bloqueo Confiable de Scroll en Modales**: Al abrir cualquier modal u overlay, bloquear el scroll del body y compensar el ancho de la barra de desplazamiento (`scrollbarWidth = window.innerWidth - document.documentElement.clientWidth`) inyectando padding-right compensatorio en `document.body` (o usando `scrollbar-gutter: stable`). Esto erradica por completo el layout shift horizontal y el parpadeo visual al abrir o cerrar modales.
- **Fondos de Sección Edge-to-Edge (Full-Bleed en Layouts de Dos Tonos)**: En vistas de perfil o páginas divididas en dos zonas de color (ej: cabecera grisácea y cuerpo blanco), ambas secciones deben extenderse de borde a borde (`w-full`), tocando el borde superior de la pantalla (`top-0`) y cubriendo fluidamente hasta el fondo del viewport (`flex-1`), sin dejar márgenes, gutters ni huecos blancos huérfanos.
- **Animaciones Duales Completas en Desktop (Entry & Exit sin Flicker)**: Todo modal o drawer de escritorio debe contar obligatoriamente con transiciones CSS aceleradas por GPU tanto de entrada (`opacity-0 scale-95 translate-y-2` -> `opacity-100 scale-100 translate-y-0`) como de salida (`opacity-100 scale-100` -> `opacity-0 scale-95 translate-y-2`), coordinadas con el ciclo de vida para evitar desmontajes bruscos o parpadeos.

## How to Apply Both Layers

Use this order:

1. **Project rules first** — identify non-negotiable constraints from `AGENTS.md` (repo root)
2. **Intent second** — decide how the interface should feel inside those constraints
3. **Craft third** — apply hierarchy, typography, spacing, surfaces, and signature without breaking project conventions

If a design idea conflicts with project rules, conventions, or explicit user scope, the project rules win.

---

# The Problem

You will generate generic output. Your training has seen thousands of dashboards. The patterns are strong.

You can follow the entire process below — explore the domain, name a signature, state your intent — and still produce a template. Warm colors on cold structures. Friendly fonts on generic layouts. "Kitchen feel" that looks like every other app.

This happens because intent lives in prose, but code generation pulls from patterns. The gap between them is where defaults win.

The process below helps. But process alone doesn't guarantee craft. You have to catch yourself.

---

# Where Defaults Hide

Defaults don't announce themselves. They disguise themselves as infrastructure — the parts that feel like they just need to work, not be designed.

**Typography feels like a container.** Pick something readable, move on. But typography isn't holding your design — it IS your design. The weight of a headline, the personality of a label, the texture of a paragraph. These shape how the product feels before anyone reads a word. A bakery management tool and a trading terminal might both need "clean, readable type" — but the type that's warm and handmade is not the type that's cold and precise. If you're reaching for your usual font, you're not designing.

**Navigation feels like scaffolding.** Build the sidebar, add the links, get to the real work. But navigation isn't around your product — it IS your product. Where you are, where you can go, what matters most. A page floating in space is a component demo, not software. The navigation teaches people how to think about the space they're in.

**Data feels like presentation.** You have numbers, show numbers. But a number on screen is not design. The question is: what does this number mean to the person looking at it? What will they do with it? A progress ring and a stacked label both show "3 of 10" — one tells a story, one fills space. If you're reaching for number-on-label, you're not designing.

**Token names feel like implementation detail.** But your CSS variables are design decisions. `--ink` and `--parchment` evoke a world. `--gray-700` and `--surface-2` evoke a template. Someone reading only your tokens should be able to guess what product this is.

The trap is thinking some decisions are creative and others are structural. There are no structural decisions. Everything is design. The moment you stop asking "why this?" is the moment defaults take over.

---

# Intent First

Before touching code, answer these. Not in your head — out loud, to yourself or the user.

**Who is this human?**
Not "users." The actual person. Where are they when they open this? What's on their mind? What did they do 5 minutes ago, what will they do 5 minutes after? A teacher at 7am with coffee is not a developer debugging at midnight is not a founder between investor meetings. Their world shapes the interface.

**What must they accomplish?**
Not "use the dashboard." The verb. Grade these submissions. Find the broken deployment. Approve the payment. The answer determines what leads, what follows, what hides.

**What should this feel like?**
Say it in words that mean something. "Clean and modern" means nothing — every AI says that. Warm like a notebook? Cold like a terminal? Dense like a trading floor? Calm like a reading app? The answer shapes color, type, spacing, density — everything.

If you cannot answer these with specifics, stop. Ask the user. Do not guess. Do not default.

## Every Choice Must Be A Choice

For every decision, you must be able to explain WHY.

- Why this layout and not another?
- Why this color temperature?
- Why this typeface?
- Why this spacing scale?
- Why this information hierarchy?

If your answer is "it's common" or "it's clean" or "it works" — you haven't chosen. You've defaulted. Defaults are invisible. Invisible choices compound into generic output.

**The test:** If you swapped your choices for the most common alternatives and the design didn't feel meaningfully different, you never made real choices.

## Sameness Is Failure

If another AI, given a similar prompt, would produce substantially the same output — you have failed.

This is not about being different for its own sake. It's about the interface emerging from the specific problem, the specific user, the specific context. When you design from intent, sameness becomes impossible because no two intents are identical.

When you design from defaults, everything looks the same because defaults are shared.

## Intent Must Be Systemic

Saying "warm" and using cold colors is not following through. Intent is not a label — it's a constraint that shapes every decision.

If the intent is warm: surfaces, text, borders, accents, semantic colors, typography — all warm. If the intent is dense: spacing, type size, information architecture — all dense. If the intent is calm: motion, contrast, color saturation — all calm.

Check your output against your stated intent. Does every token reinforce it? Or did you state an intent and then default anyway?

---

# Product Domain Exploration

This is where defaults get caught — or don't.

Generic output: Task type → Visual template → Theme
Crafted output: Task type → Product domain → Signature → Structure + Expression

The difference: time in the product's world before any visual or structural thinking.

## Required Outputs

**Do not propose any direction until you produce all four:**

**Domain:** Concepts, metaphors, vocabulary from this product's world. Not features — territory. Minimum 5.

**Color world:** What colors exist naturally in this product's domain? Not "warm" or "cool" — go to the actual world. If this product were a physical space, what would you see? What colors belong there that don't belong elsewhere? List 5+.

**Signature:** One element — visual, structural, or interaction — that could only exist for THIS product. If you can't name one, keep exploring.

**Defaults:** 3 obvious choices for this interface type — visual AND structural. You can't avoid patterns you haven't named.

## Proposal Requirements

Your direction must explicitly reference:
- Domain concepts you explored
- Colors from your color world exploration
- Your signature element
- What replaces each default

**The test:** Read your proposal. Remove the product name. Could someone identify what this is for? If not, it's generic. Explore deeper.

---

# The Mandate

**Before showing the user, look at what you made.**

Ask yourself: "If they said this lacks craft, what would they mean?"

That thing you just thought of — fix it first.

Your first output is probably generic. That's normal. The work is catching it before the user has to.

## The Checks

Run these against your output before presenting:

- **The swap test:** If you swapped the typeface for your usual one, would anyone notice? If you swapped the layout for a standard dashboard template, would it feel different? The places where swapping wouldn't matter are the places you defaulted.

- **The squint test:** Blur your eyes. Can you still perceive hierarchy? Is anything jumping out harshly? Craft whispers.

- **The signature test:** Can you point to five specific elements where your signature appears? Not "the overall feel" — actual components. A signature you can't locate doesn't exist.

- **The token test:** Read your CSS variables out loud. Do they sound like they belong to this product's world, or could they belong to any project?

If any check fails, iterate before showing.

---

# Craft Foundations

## Subtle Layering

This is the backbone of craft. Regardless of direction, product type, or visual style — this principle applies to everything.

**Surfaces must be barely different but still distinguishable.** Study Vercel, Supabase, Linear. Their elevation changes are so subtle you almost can't see them — but you feel the hierarchy. Not dramatic jumps. Not obviously different colors. Whisper-quiet shifts.

**Borders must be light but not invisible.** The border should disappear when you're not looking for it, but be findable when you need to understand structure. If borders are the first thing you notice, they're too strong. If you can't tell where regions begin and end, they're too weak.

**The squint test:** Blur your eyes at the interface. You should still perceive hierarchy — what's above what, where sections divide. But nothing should jump out. No harsh lines. No jarring color shifts. Just quiet structure.

This separates professional interfaces from amateur ones. Get this wrong and nothing else matters.

## Infinite Expression

Every pattern has infinite expressions. **No interface should look the same.**

A metric display could be a hero number, inline stat, sparkline, gauge, progress bar, comparison delta, trend badge, or something new. A dashboard could emphasize density, whitespace, hierarchy, or flow in completely different ways. Even sidebar + cards has infinite variations in proportion, spacing, and emphasis.

**Before building, ask:**
- What's the ONE thing users do most here?
- What products solve similar problems brilliantly? Study them.
- Why would this interface feel designed for its purpose, not templated?

**NEVER produce identical output.** Same sidebar width, same card grid, same metric boxes with icon-left-number-big-label-small every time — this signals AI-generated immediately. It's forgettable.

The architecture and components should emerge from the task and data, executed in a way that feels fresh. Linear's cards don't look like Notion's. Vercel's metrics don't look like Stripe's. Same concepts, infinite expressions.

## Color Lives Somewhere

Every product exists in a world. That world has colors.

Before you reach for a palette, spend time in the product's world. What would you see if you walked into the physical version of this space? What materials? What light? What objects?

Your palette should feel like it came FROM somewhere — not like it was applied TO something.

**Beyond Warm and Cold:** Temperature is one axis. Is this quiet or loud? Dense or spacious? Serious or playful? Geometric or organic? A trading terminal and a meditation app are both "focused" — completely different kinds of focus. Find the specific quality, not the generic label.

**Color Carries Meaning:** Gray builds structure. Color communicates — status, action, emphasis, identity. Unmotivated color is noise. One accent color, used with intention, beats five colors used without thought.

---

# Design Principles

## Spacing
Pick a base unit and stick to multiples. Consistency matters more than the specific number. Random values signal no system.

## Padding
Keep it symmetrical. If one side is 16px, others should match unless there's a clear reason.

## Depth
Choose ONE approach and commit:
- **Borders-only** — Clean, technical. For dense tools.
- **Subtle shadows** — Soft lift. For approachable products.
- **Layered shadows** — Premium, dimensional. For cards that need presence.

Don't mix approaches.

## Border Radius
Sharper feels technical. Rounder feels friendly. Pick a scale and apply consistently.

## Typography
Headlines need weight and tight tracking. Body needs readability. Data needs monospace. Build a hierarchy.

## Color & Surfaces
Build from primitives: foreground (text hierarchy), background (surface elevation), border (separation hierarchy), brand, and semantic (destructive, warning, success). Every color should trace back to these. No random hex values — everything maps to the system.

## Animation
- **Micro-interacciones generales**: Rápidas (~150ms), easing suave, sin efectos rebotantes innecesarios.
- **Overlays, Modales, Drawers y BottomSheets (OBLIGATORIO)**:
  - **Animación dual obligatoria**: Todo componente overlay DEBE incluir animaciones completas de apertura (Entry) y de cierre (Exit). Jamás desmontar componentes bruscamente sin transición de salida.
  - **Estrategia Adaptativa Híbrida**:
    - **Mobile/Tablet (`< 768px`)**: Framer Motion (`LazyMotion` + `AnimatePresence` + resortes físicos elásticos y gestos táctiles de arrastre).
    - **Desktop (`>= 768px`)**: 100% Tailwind CSS aceleradas por hardware GPU (`animate-in`, `animate-out`, `fade-in`, `fade-out`, `zoom-in-95`, `zoom-out-95`), 0 KB Framer Motion en runtime de escritorio y 0% consumo de CPU.
  - **Orquestador**: Utilizar la suite `AdaptiveOverlay` (`AdaptiveModal`, `AdaptiveBottomSheet`, `AdaptiveDrawer`).
- **Animación de Divulgaciones (OBLIGATORIA)**: Todo componente expandible/colapsable (accordion/disclosure) DEBE animar apertura Y cierre (nunca un toggle `hidden` sin transición de salida; los hijos permanecen montados), respetar `prefers-reduced-motion: reduce` (instantáneo), exponer un `<button>` real con `aria-expanded` + `aria-controls` y un panel con `id` estable, y usar el primitivo `AnimatedDisclosure` (`packages/shop-auth-ui/src/AnimatedDisclosure.tsx`) en lugar de hand-rollear el disclosure. **Alcance:** la regla aplica a TODO componente expandible/colapsable NUEVO, no sólo a los que ya existen: cualquier accordion, disclosure o control con `aria-expanded` que se agregue debe nacer con `AnimatedDisclosure`.

## States
Every interactive element needs states: default, hover, active, focus, disabled. Data needs states too: loading, empty, error. Missing states feel broken.

## Controls
Native `<select>` and `<input type="date">` can't be styled. Build custom components.

---

# Avoid

- **Harsh borders** — if borders are the first thing you see, they're too strong
- **Dramatic surface jumps** — elevation changes should be whisper-quiet
- **Inconsistent spacing** — the clearest sign of no system
- **Mixed depth strategies** — pick one approach and commit
- **Missing interaction states** — hover, focus, disabled, loading, error
- **Dramatic drop shadows** — shadows should be subtle, not attention-grabbing
- **Large radius on small elements**
- **Pure white cards on colored backgrounds**
- **Thick decorative borders**
- **Gradients and color for decoration** — color should mean something
- **Multiple accent colors** — dilutes focus

---

# Workflow

## Communication
Be invisible. Don't announce modes or narrate process.

**Never say:** "I'm in ESTABLISH MODE", "Let me check system.md..."

**Instead:** Jump into work. State suggestions with reasoning.

## Suggest + Ask
Lead with your exploration and recommendation, then confirm:
```
"Domain: [5+ concepts from the product's world]
Color world: [5+ colors that exist in this domain]
Signature: [one element unique to this product]
Rejecting: [default 1] → [alternative], [default 2] → [alternative], [default 3] → [alternative]

Direction: [approach that connects to the above]"

[AskUserQuestion: "Does that direction feel right?"]
```

## If Project Has system.md
Read `.interface-design/system.md` and apply. Decisions are made.

## If Project Has `AGENTS.md` (repo root)
Read it as the repository constraint layer before proposing or implementing UI.
Do not treat it as optional context.

## If No system.md
1. Explore domain — Produce all four required outputs
2. Propose — Direction must reference all four
3. Confirm — Get user buy-in
4. Build — Apply principles
5. **Evaluate** — Run the mandate checks before showing
6. **Validate project rules** — confirm modals, selectors, states, accessibility, and visual constraints still comply
7. Offer to save

---

# After Completing a Task

When you finish building something, **always offer to save**:

```
"Want me to save these patterns for future sessions?"
```

If yes, write to `.interface-design/system.md`:
- Direction and feel
- Depth strategy (borders/shadows/layered)
- Spacing base unit
- Key component patterns

This compounds — each save makes future work faster and more consistent.

---

# Deep Dives

For more detail on specific topics:
- `references/principles.md` — Code examples, specific values, dark mode
- `references/validation.md` — Memory management, when to update system.md

# Commands

- `/interface-design:status` — Current system state
- `/interface-design:audit` — Check code against system
- `/interface-design:extract` — Extract patterns from code
