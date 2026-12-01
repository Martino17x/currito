---
name: react-solid-rules
description: Directrices de SOLID, SRP, Container-Presentational y custom hooks en React para Equarys.
metadata:
  author: equarys
  version: "1.0.0"
---

# React SOLID Rules & Component Architecture (Equarys)

Esta skill define las reglas obligatorias de diseño de software y arquitectura de componentes para el frontend de Equarys, basadas en los principios SOLID, SRP (Single Responsibility Principle) y el patrón Container-Presentational (Smart/Dumb Components).

## Principios Fundamentales

1. **S - Single Responsibility Principle (SRP)**:
   - Un componente debe cumplir una sola responsabilidad. Si un componente combina lógica de negocio, llamadas a API, validaciones, renderizado complejo y layouts responsivos, debe dividirse: extraer la lógica a hooks y fragmentar la UI en componentes atómicos.
   
2. **O - Open/Closed Principle**:
   - Los componentes deben estar abiertos a la extensión y cerrados a la modificación. Utilizar composición (`children`) o inyección de componentes y props para extender el comportamiento, en lugar de agregar condicionales complejos en su interior.
   
3. **L - Liskov Substitution Principle**:
   - Los componentes derivados o wrappers (por ejemplo, un input personalizado) deben poder utilizarse de la misma forma que el elemento original sin romper la interfaz esperada. Propagar correctamente las referencias (`forwardRef`) y las props nativas.

4. **I - Interface Segregation Principle**:
   - No obligar a un componente a depender de props que no utiliza. Si un componente solo requiere un texto y un color, recibir únicamente esos valores y no el objeto `user` o `product` completo.

5. **D - Dependency Inversion Principle**:
   - Depender de abstracciones, no de concreciones. Utilizar contextos o inyección de dependencias (por ejemplo, recibir manejadores de eventos como props) en lugar de importar instancias globales rígidas dentro de componentes presentacionales.

---

## Patrón Container-Presentational (Smart/Dumb)

En Equarys estructuramos los componentes interactivos dividiéndolos en dos capas claras:

### 1. Smart Components (Containers / Orchestrators)
- **Rol**: Manejar el estado, interactuar con la base de datos (Supabase), persistir datos, manejar efectos globales y orquestar subcomponentes.
- **Ubicación**: Generalmente son los archivos de entrada del módulo (ej. `index.tsx` de una página o sección grande).
- **Regla**: NO deben renderizar estilos de presentación complejos ni layouts densos. Deben delegar el renderizado visual a los dumb components y pasarles el estado y los callbacks necesarios.

### 2. Dumb Components (Presentational Components)
- **Rol**: Renderizar la UI basándose únicamente en las props recibidas.
- **Ubicación**: Subdirectorio `/components` o archivos atómicos.
- **Regla**: Deben ser puros, predecibles y reutilizables. No deben realizar efectos secundarios directos (como `useEffect` llamando a Supabase) ni acceder al estado global directamente si se puede evitar. Deben gatillar callbacks provistos por el container.

---

## Custom Hooks para Encapsulación de Lógica

Toda lógica no visual debe vivir fuera del componente de UI:

- **Data Fetching & Server State**: TODO data fetching asíncrono (Supabase, APIs) DEBE encapsularse en custom hooks que consuman **TanStack Query** (`useQuery` / `useMutation`). Prohibido usar `useEffect` + `useState` para traer datos del servidor.
- **Efectos y State**: `useEffect` se reserva únicamente para sincronizar el componente con eventos imperativos externos (listeners de atajos de teclado, barcode scanner, ResizeObserver).
- **Naming**: Los hooks deben seguir la convención `use[Domain][Action]` (ej. `useCatalogDesignState`, `useProductsQuery`).
- **Retorno**: Los hooks deben retornar interfaces limpias (variables de estado listas para consumir y funciones callback de alto nivel).

---

## Código limpio permanente (cero tolerancia)

Reglas obligatorias para todo cambio en frontend. Sin excepciones ni aplazamientos ("por si acaso" está prohibido).

1. **Código muerto prohibido**: ningún símbolo sin referencia sobrevive al cambio. Al reemplazar un componente, ruta, export, helper o test, eliminar el original en el MISMO cambio. Verificación obligatoria antes de commitear con búsqueda de referencias de imports y exports.
   - Mal: se crea `SalesChartV2.tsx` y se conserva `SalesChart.tsx` sin uso.
   ```tsx
   // Mal: reemplazo sin eliminar el original.
   // SalesChart.tsx sigue exportado pero ninguna vista lo importa.
   export function SalesChart() { /* obsoleto, sin referencias */ }
   export function SalesChartV2() { /* reemplazo en uso */ }
   ```
   - Bien: un solo componente vivo y barrel actualizado.
   ```tsx
   // Bien: el reemplazo sustituye al original en el mismo cambio.
   export function SalesChart() { /* version vigente */ }
   ```
   ```bash
   rg "SalesChart" --glob '*.tsx' --glob '*.ts'
   rg "export (function|const|default)" apps/dashboard/src/modules/Sales --glob '*.tsx'
   ```

2. **DRY / duplicación**: lógica o copy repetido 2 o más veces se extrae a una fuente única (helpers, constantes o paneles compartidos). Ejemplo canónico: topes duplicados entre EF y dashboard deben vivir en una sola fuente del servidor.
   - Mal: el mismo mapa de topes copiado en dos módulos.
   ```ts
   // Mal: constante duplicada en EF y dashboard.
   // modules/ef/caps.ts
   export const CAPS = { max: 10, min: 1 };
   // modules/dashboard/caps.ts
   export const CAPS = { max: 10, min: 1 };
   ```
   - Bien: fuente única importada por ambos.
   ```ts
   // Bien: fuente única en el servidor.
   // server/caps.ts
   export const CAPS = { max: 10, min: 1 } as const;
   // modules/ef/panel.tsx y modules/dashboard/panel.tsx
   import { CAPS } from "@/server/caps";
   ```

3. **Redundancias**: no re-declarar lo que el framework o la capa de datos ya garantiza. Prohibido re-filtrar en cliente lo que el RPC ya filtra y prohibida la doble fuente de verdad (por ejemplo, dos tablas de suscriptores para el mismo concepto).
   - Mal: filtrado cliente redundante sobre datos ya filtrados por el RPC.
   ```tsx
   // Mal: el RPC ya devuelve solo activos; el filtro local es redundante.
   const { data } = useActiveSubscribersQuery();
   const visible = data.filter((s) => s.status === "active");
   ```
   - Bien: consumir el contrato del RPC tal como fue definido.
   ```tsx
   // Bien: el RPC garantiza el invariante; la vista lo consume directo.
   const { data } = useActiveSubscribersQuery();
   const visible = data ?? [];
   ```
   - Mal: dos tablas (`subscribers` + `newsletter_subscribers`) para el mismo concepto. Bien: una sola tabla `subscribers` con columna `channel`.

4. **Boilerplate remanente**: al unificar o renombrar, eliminar containers, barrels e imports huérfanos en el mismo cambio. Prohibido conservar archivos, re-exports o dependencias sin uso como respaldo.
   - Mal: barrel que sigue re-exportando el container eliminado.
   ```ts
   // Mal: re-export huérfano tras la unificación.
   export * from "./SalesContainer"; // archivo ya eliminado o sin uso
   export * from "./SalesPanel";
   ```
   - Bien: barrel con únicamente lo vigente.
   ```ts
   // Bien: solo la superficie en uso.
   export * from "./SalesPanel";
   ```
   ```bash
   rg "SalesContainer" --glob '*.tsx' --glob '*.ts'
   ```

5. **Riesgos técnicos declarados**: cada cambio debe declarar riesgos residuales (qué puede romperse, qué quedó pendiente, qué requiere seguimiento), con el mismo rigor que los Result Contracts de este repositorio.
   - Formato mínimo en el Result Contract:
   ```
   risks: ["El panel X aún depende del hook legacy useOldQuery; migrar en la próxima tarea", "Sin riesgo en RLS: cambio solo visual"]
   ```

6. **Regla de cierre de cambio**: ningún commit que agregue un reemplazo puede dejar el original vivo. El Result Contract de cada tarea debe incluir `código muerto verificado: sí/no + cómo` (comando grep ejecutado y resultado).
   ```
   código muerto verificado: sí (rg "LegacyPanel" sin resultados en apps/dashboard/src)
   ```

---

## Directrices de Calidad en Equarys

- **Strict TypeScript**: Siempre tipar todas las props de los componentes y los retornos de los hooks. Evitar el tipo `any`.
- **Encoding Impecable**: No se toleran errores de encoding ni mojibakes. Guardar todos los archivos en UTF-8 sin BOM.
- **Consistencia Visual**: Seguir la identidad de marca British Racing Green Metallic. Utilizar las clases globales e íconos de negocio del sistema, sin inventar estilos nuevos ni meter UI vibecoded.

---

## Higiene de Red, Egress y Estado del Servidor (Cero Agotamiento de Cuotas Cloud)

Los agentes de desarrollo suelen cometer el error de diseñar componentes que funcionan en local con 5 elementos pero que agotan cuotas de Egress y saturan conexiones de Supabase en producción (con 800+ registros y múltiples pestañas abiertas). Para evitarlo:

### 1. Prohibición de Polling Agresivo (< 30s)
- **Regla:** Queda **estrictamente prohibido** configurar `refetchInterval` menor a 30.000 ms (30 segundos).
- **Guard en segundo plano obligatorio:** Todo hook de polling debe incluir explícitamente:
  ```ts
  refetchInterval: 30000,
  refetchIntervalInBackground: false, // OBLIGATORIO: 0 peticiones si la pestaña está oculta
  ```
- **Reactividad:** El refresco de datos ante eventos de usuario (crear orden, aprobar venta, ajustar inventario) se debe hacer SIEMPRE mediante invalidación de caché (`queryClient.invalidateQueries({ queryKey: [...] })`), NUNCA acelerando el intervalo de polling.

### 2. Payload Budgets y Proyección Estricta (< 50 KB)
- **Regla:** Prohibido utilizar servicios de consulta completos ("God Queries" como `getProducts()` que realizan joins con variantes, imágenes, stock por sucursal y atributos) para widgets, métricas, alertas o modales de resumen.
- **Ejemplo Mal:**
  ```tsx
  // MAL: Descarga 3 a 5 MB de JSON anidado solo para contar cuántos items tienen stock bajo
  useEffect(() => {
    getProducts(businessId).then(res => setLowStockCount(res.data.filter(p => p.stock < 5).length));
  }, [businessId]);
  ```
- **Ejemplo Bien:**
  ```tsx
  // BIEN: Consume un hook dedicado con proyección quirúrgica (< 15 KB) y caché compartida
  const { data: stockAlerts = [] } = useStockAlerts(businessId, branchId);
  const lowStockCount = stockAlerts.length;
  ```

### 3. Deduplicación en Pantallas Compuestas
- Múltiples componentes montados en la misma pantalla (ej: `StockBreakRiskWidget` y `StockAlertsWidget` en `DashboardOverview`) DEBEN consumir el mismo custom hook con la misma `queryKey` y un `staleTime` razonable (mínimo 5 minutos para métricas administrativas).
- De esta forma, TanStack Query realiza **una sola petición HTTP física**, deduplica en memoria y sirve a todos los widgets con 0 KB de egress adicional.

