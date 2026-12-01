import type { TemplateId } from '../../types/resume';

export interface TemplatePreviewThumbnailProps {
  templateId: TemplateId;
  accentColor?: string;
  className?: string;
}

/**
 * Miniatura vectorial gráfica de alta fidelidad en proporción A4 exacta (210 x 297)
 * para representar el diseño visual real de cada una de las 15 plantillas de Currito.
 */
export function TemplatePreviewThumbnail({
  templateId,
  accentColor = '#0f766e',
  className = 'tpl-preview-a4',
}: TemplatePreviewThumbnailProps) {
  const accent = accentColor || '#0f766e';

  switch (templateId) {
    /* -------------------------------------------------------------------------
       1. CATALINA UX: Asimétrico cálido peach, banner superior, viñetas en flecha
       ------------------------------------------------------------------------- */
    case 'catalina-ux':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          {/* Fondo blanco base */}
          <rect width="210" height="297" fill="#ffffff" />
          {/* Banner superior peach a sangre */}
          <rect x="0" y="0" width="210" height="8" fill="#d49b78" />

          {/* Header con foto circular y acento peach */}
          <circle cx="34" cy="36" r="16" fill="#fde8db" stroke="#d49b78" strokeWidth="2" />
          <circle cx="34" cy="36" r="11" fill="#e7b899" />
          <rect x="58" y="24" width="95" height="9" rx="2" fill="#7c4425" />
          <rect x="58" y="37" width="68" height="5" rx="1.5" fill="#a06443" />
          <rect x="58" y="46" width="115" height="3" rx="1" fill="#94a3b8" />
          <line x1="14" y1="58" x2="196" y2="58" stroke="#f0d5c4" strokeWidth="1" />

          {/* Columna Principal Izquierda (Ancho ~112) */}
          <rect x="14" y="68" width="55" height="6" rx="1.5" fill="#7c4425" />
          <rect x="14" y="78" width="85" height="5" rx="1" fill="#1e293b" />
          <rect x="14" y="85" width="60" height="3.5" rx="1" fill="#a06443" />

          {/* Viñetas con flecha en peach > */}
          <polygon points="15,93 18,95 15,97" fill="#d49b78" />
          <rect x="22" y="93" width="95" height="3" rx="1" fill="#64748b" />
          <polygon points="15,100 18,102 15,104" fill="#d49b78" />
          <rect x="22" y="100" width="90" height="3" rx="1" fill="#64748b" />
          <polygon points="15,107 18,109 15,111" fill="#d49b78" />
          <rect x="22" y="107" width="85" height="3" rx="1" fill="#64748b" />

          {/* Trabajo 2 */}
          <rect x="14" y="120" width="80" height="5" rx="1" fill="#1e293b" />
          <rect x="14" y="127" width="55" height="3.5" rx="1" fill="#a06443" />
          <polygon points="15,135 18,137 15,139" fill="#d49b78" />
          <rect x="22" y="135" width="95" height="3" rx="1" fill="#64748b" />
          <polygon points="15,142 18,144 15,146" fill="#d49b78" />
          <rect x="22" y="142" width="88" height="3" rx="1" fill="#64748b" />

          {/* Sección Educación */}
          <rect x="14" y="160" width="50" height="6" rx="1.5" fill="#7c4425" />
          <rect x="14" y="170" width="90" height="5" rx="1" fill="#1e293b" />
          <rect x="14" y="177" width="80" height="3" rx="1" fill="#64748b" />
          <rect x="14" y="188" width="85" height="5" rx="1" fill="#1e293b" />
          <rect x="14" y="195" width="75" height="3" rx="1" fill="#64748b" />

          {/* Columna Lateral Derecha Peach Soft */}
          <rect x="130" y="66" width="66" height="216" rx="4" fill="#fdfbf9" stroke="#faede6" strokeWidth="1" />
          <rect x="138" y="76" width="48" height="5" rx="1" fill="#7c4425" />
          <rect x="138" y="86" width="50" height="8" rx="4" fill="#faede6" stroke="#f0d5c4" strokeWidth="0.8" />
          <rect x="138" y="98" width="45" height="8" rx="4" fill="#faede6" stroke="#f0d5c4" strokeWidth="0.8" />
          <rect x="138" y="110" width="48" height="8" rx="4" fill="#faede6" stroke="#f0d5c4" strokeWidth="0.8" />
          <rect x="138" y="122" width="42" height="8" rx="4" fill="#faede6" stroke="#f0d5c4" strokeWidth="0.8" />

          <rect x="138" y="142" width="44" height="5" rx="1" fill="#7c4425" />
          <rect x="138" y="152" width="50" height="3.5" rx="1" fill="#64748b" />
          <rect x="138" y="158" width="45" height="3.5" rx="1" fill="#94a3b8" />
          <rect x="138" y="168" width="50" height="3.5" rx="1" fill="#64748b" />
          <rect x="138" y="174" width="40" height="3.5" rx="1" fill="#94a3b8" />

          <rect x="138" y="194" width="46" height="5" rx="1" fill="#7c4425" />
          <rect x="138" y="204" width="50" height="4" rx="1" fill="#a06443" />
          <rect x="138" y="212" width="48" height="4" rx="1" fill="#a06443" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       2. CARLA SALES: Sidebar Blush Pink a sangre, foto enmarcada, pills de sección
       ------------------------------------------------------------------------- */
    case 'carla-sales':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          {/* Sidebar Blush Pink a sangre a la izquierda */}
          <rect x="0" y="0" width="68" height="297" fill="#fdf2f6" stroke="#fbcfe8" strokeWidth="0.8" />

          {/* Foto circular con marco destacado */}
          <circle cx="34" cy="38" r="16" fill="#ffffff" stroke="#d88ba8" strokeWidth="2.5" />
          <circle cx="34" cy="38" r="12" fill="#fbcfe8" />
          <rect x="12" y="62" width="44" height="6.5" rx="1.5" fill="#831843" />
          <rect x="15" y="71" width="38" height="4" rx="1" fill="#9d174d" />

          {/* Pills de contacto y habilidades en sidebar */}
          <rect x="10" y="86" width="48" height="9" rx="4.5" fill="#fbcfe8" />
          <rect x="10" y="99" width="48" height="9" rx="4.5" fill="#ffffff" stroke="#fbcfe8" strokeWidth="0.8" />
          <rect x="10" y="112" width="44" height="9" rx="4.5" fill="#ffffff" stroke="#fbcfe8" strokeWidth="0.8" />
          <rect x="10" y="125" width="48" height="9" rx="4.5" fill="#ffffff" stroke="#fbcfe8" strokeWidth="0.8" />

          <rect x="10" y="148" width="42" height="5" rx="1" fill="#831843" />
          <rect x="10" y="157" width="48" height="3" rx="1" fill="#9d174d" />
          <rect x="10" y="163" width="44" height="3" rx="1" fill="#9d174d" />
          <rect x="10" y="169" width="46" height="3" rx="1" fill="#9d174d" />

          {/* Columna Derecha con Pastillas de Sección */}
          <rect x="80" y="24" width="55" height="11" rx="5.5" fill="#fce7f0" />
          <rect x="80" y="40" width="116" height="3.5" rx="1" fill="#64748b" />
          <rect x="80" y="47" width="110" height="3.5" rx="1" fill="#94a3b8" />
          <rect x="80" y="54" width="105" height="3.5" rx="1" fill="#94a3b8" />

          {/* Sección Experiencia */}
          <rect x="80" y="70" width="75" height="11" rx="5.5" fill="#fce7f0" />
          <rect x="80" y="86" width="95" height="5.5" rx="1" fill="#1e293b" />
          <rect x="80" y="93" width="65" height="4" rx="1" fill="#9d174d" />
          <rect x="80" y="100" width="116" height="3.5" rx="1" fill="#64748b" />
          <rect x="80" y="106" width="112" height="3.5" rx="1" fill="#94a3b8" />
          <rect x="80" y="112" width="108" height="3.5" rx="1" fill="#94a3b8" />

          {/* Trabajo 2 */}
          <rect x="80" y="126" width="90" height="5.5" rx="1" fill="#1e293b" />
          <rect x="80" y="133" width="60" height="4" rx="1" fill="#9d174d" />
          <rect x="80" y="140" width="116" height="3.5" rx="1" fill="#64748b" />
          <rect x="80" y="146" width="105" height="3.5" rx="1" fill="#94a3b8" />

          {/* Sección Educación */}
          <rect x="80" y="166" width="60" height="11" rx="5.5" fill="#fce7f0" />
          <rect x="80" y="182" width="95" height="5" rx="1" fill="#1e293b" />
          <rect x="80" y="189" width="110" height="3.5" rx="1" fill="#64748b" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       3. HORTENCIA AUDIT: Sidebar Lavanda suave con borde lila intenso a la izquierda
       ------------------------------------------------------------------------- */
    case 'hortencia-audit':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          {/* Sidebar Lavanda suave */}
          <rect x="0" y="0" width="70" height="297" fill="#f5f3ff" />
          {/* Borde lila intenso a sangre */}
          <line x1="0" y1="0" x2="0" y2="297" stroke="#7c3aed" strokeWidth="5" />

          <circle cx="35" cy="38" r="16" fill="#ede9fe" stroke="#c4b5fd" strokeWidth="2.5" />
          <circle cx="35" cy="38" r="11" fill="#8b5cf6" opacity="0.3" />
          <rect x="12" y="62" width="46" height="6.5" rx="1.5" fill="#5b21b6" />
          <rect x="15" y="71" width="40" height="4" rx="1" fill="#6d28d9" />

          {/* Skills y Certificaciones */}
          <rect x="12" y="90" width="42" height="5" rx="1" fill="#5b21b6" />
          <rect x="12" y="100" width="46" height="8" rx="2" fill="#ede9fe" stroke="#ddd6fe" strokeWidth="0.8" />
          <rect x="12" y="111" width="42" height="8" rx="2" fill="#ede9fe" stroke="#ddd6fe" strokeWidth="0.8" />
          <rect x="12" y="122" width="46" height="8" rx="2" fill="#ede9fe" stroke="#ddd6fe" strokeWidth="0.8" />

          <rect x="12" y="144" width="44" height="5" rx="1" fill="#5b21b6" />
          <rect x="12" y="154" width="46" height="3" rx="1" fill="#6d28d9" />
          <rect x="12" y="160" width="42" height="3" rx="1" fill="#6d28d9" />

          {/* Columna Derecha Contable */}
          <rect x="84" y="24" width="75" height="6" rx="1" fill="#5b21b6" />
          <line x1="84" y1="33" x2="198" y2="33" stroke="#8b5cf6" strokeWidth="1.2" />
          <rect x="84" y="40" width="114" height="3.5" rx="1" fill="#475569" />
          <rect x="84" y="47" width="108" height="3.5" rx="1" fill="#94a3b8" />

          {/* Experiencia */}
          <rect x="84" y="68" width="90" height="6" rx="1" fill="#5b21b6" />
          <line x1="84" y1="77" x2="198" y2="77" stroke="#8b5cf6" strokeWidth="1.2" />
          <rect x="84" y="85" width="95" height="5.5" rx="1" fill="#0f172a" />
          <rect x="84" y="93" width="114" height="3.5" rx="1" fill="#64748b" />
          <rect x="84" y="99" width="110" height="3.5" rx="1" fill="#94a3b8" />
          <rect x="84" y="105" width="104" height="3.5" rx="1" fill="#94a3b8" />

          <rect x="84" y="122" width="90" height="5.5" rx="1" fill="#0f172a" />
          <rect x="84" y="130" width="114" height="3.5" rx="1" fill="#64748b" />
          <rect x="84" y="136" width="108" height="3.5" rx="1" fill="#94a3b8" />

          {/* Educación */}
          <rect x="84" y="162" width="70" height="6" rx="1" fill="#5b21b6" />
          <line x1="84" y1="171" x2="198" y2="171" stroke="#8b5cf6" strokeWidth="1.2" />
          <rect x="84" y="179" width="95" height="5" rx="1" fill="#1e293b" />
          <rect x="84" y="186" width="110" height="3.5" rx="1" fill="#64748b" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       4. FRANCISCO CORPORATE: Sidebar Deep Navy con badge celeste y doble divisor
       ------------------------------------------------------------------------- */
    case 'francisco-corporate':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          {/* Sidebar Deep Navy */}
          <rect x="0" y="0" width="70" height="297" fill="#1e3a5f" />

          {/* Badge Celeste de Rol */}
          <rect x="12" y="20" width="46" height="9" rx="2" fill="#93c5fd" />
          {/* Avatar con anillo celeste */}
          <circle cx="35" cy="46" r="16" fill="#0f2744" stroke="#93c5fd" strokeWidth="2" />
          <rect x="10" y="70" width="50" height="7" rx="1.5" fill="#f8fafc" />
          <rect x="14" y="80" width="42" height="4" rx="1" fill="#93c5fd" />

          {/* Sidebar Contacto & Competencias */}
          <rect x="10" y="98" width="40" height="4.5" rx="1" fill="#93c5fd" />
          <rect x="10" y="106" width="50" height="3" rx="1" fill="#cbd5e1" />
          <rect x="10" y="112" width="45" height="3" rx="1" fill="#cbd5e1" />

          <rect x="10" y="126" width="40" height="4.5" rx="1" fill="#93c5fd" />
          <rect x="10" y="134" width="50" height="7" rx="1.5" fill="#2d4a6f" stroke="#93c5fd" strokeWidth="0.6" />
          <rect x="10" y="144" width="45" height="7" rx="1.5" fill="#2d4a6f" stroke="#93c5fd" strokeWidth="0.6" />
          <rect x="10" y="154" width="48" height="7" rx="1.5" fill="#2d4a6f" stroke="#93c5fd" strokeWidth="0.6" />

          {/* Columna Derecha Ejecutiva */}
          <rect x="84" y="24" width="80" height="7" rx="1" fill="#1e3a5f" />
          <line x1="84" y1="33" x2="198" y2="33" stroke="#1e3a5f" strokeWidth="1.5" />
          <line x1="84" y1="35.5" x2="198" y2="35.5" stroke="#94a3b8" strokeWidth="0.6" />
          <rect x="84" y="42" width="114" height="3.5" rx="1" fill="#475569" />
          <rect x="84" y="49" width="106" height="3.5" rx="1" fill="#94a3b8" />

          {/* Trayectoria */}
          <rect x="84" y="70" width="95" height="7" rx="1" fill="#1e3a5f" />
          <line x1="84" y1="79" x2="198" y2="79" stroke="#1e3a5f" strokeWidth="1.5" />
          <line x1="84" y1="81.5" x2="198" y2="81.5" stroke="#94a3b8" strokeWidth="0.6" />
          <rect x="84" y="88" width="95" height="5.5" rx="1" fill="#0f172a" />
          <rect x="84" y="96" width="114" height="3.5" rx="1" fill="#64748b" />
          <rect x="84" y="102" width="110" height="3.5" rx="1" fill="#94a3b8" />

          <rect x="84" y="120" width="90" height="5.5" rx="1" fill="#0f172a" />
          <rect x="84" y="128" width="114" height="3.5" rx="1" fill="#64748b" />
          <rect x="84" y="134" width="105" height="3.5" rx="1" fill="#94a3b8" />

          {/* Formación */}
          <rect x="84" y="158" width="80" height="7" rx="1" fill="#1e3a5f" />
          <line x1="84" y1="167" x2="198" y2="167" stroke="#1e3a5f" strokeWidth="1.5" />
          <line x1="84" y1="169.5" x2="198" y2="169.5" stroke="#94a3b8" strokeWidth="0.6" />
          <rect x="84" y="177" width="100" height="5" rx="1" fill="#1e293b" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       5. EMILIA RETAIL: Fondo Sand beige uniforme, foto card y tipografía serif
       ------------------------------------------------------------------------- */
    case 'emilia-retail':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          {/* Fondo uniforme Sand / Beige */}
          <rect width="210" height="297" fill="#f5ebe0" />

          {/* Foto rectangular tipo card con marco */}
          <rect x="14" y="20" width="28" height="36" rx="3" fill="#ffffff" stroke="#d7c9bd" strokeWidth="1" />
          <rect x="18" y="24" width="20" height="28" rx="2" fill="#e6ccb2" />

          {/* Nombre y subtítulo serif espresso */}
          <rect x="50" y="22" width="110" height="9" rx="1.5" fill="#4a2e1b" />
          <rect x="50" y="35" width="75" height="5" rx="1" fill="#7f4f24" />
          <rect x="50" y="44" width="125" height="3.5" rx="1" fill="#8c7a6b" />
          <line x1="14" y1="62" x2="196" y2="62" stroke="#d7c9bd" strokeWidth="1" />

          {/* Sección 1: Perfil */}
          <rect x="14" y="72" width="65" height="6" rx="1" fill="#7f4f24" />
          <line x1="14" y1="80" x2="196" y2="80" stroke="#a3704c" strokeWidth="1" />
          <rect x="14" y="87" width="182" height="3.5" rx="1" fill="#4a2e1b" />
          <rect x="14" y="93" width="170" height="3.5" rx="1" fill="#8c7a6b" />

          {/* Sección 2: Experiencia */}
          <rect x="14" y="110" width="85" height="6" rx="1" fill="#7f4f24" />
          <line x1="14" y1="118" x2="196" y2="118" stroke="#a3704c" strokeWidth="1" />
          <rect x="14" y="126" width="95" height="5.5" rx="1" fill="#4a2e1b" />
          <rect x="14" y="134" width="182" height="3.5" rx="1" fill="#5c4d41" />
          <rect x="14" y="140" width="175" height="3.5" rx="1" fill="#8c7a6b" />
          <rect x="14" y="146" width="168" height="3.5" rx="1" fill="#8c7a6b" />

          <rect x="14" y="160" width="90" height="5.5" rx="1" fill="#4a2e1b" />
          <rect x="14" y="168" width="182" height="3.5" rx="1" fill="#5c4d41" />
          <rect x="14" y="174" width="160" height="3.5" rx="1" fill="#8c7a6b" />

          {/* Tags de Competencias */}
          <rect x="14" y="196" width="60" height="6" rx="1" fill="#7f4f24" />
          <line x1="14" y1="204" x2="196" y2="204" stroke="#a3704c" strokeWidth="1" />
          <rect x="14" y="212" width="50" height="8" rx="2" fill="#ede0d4" stroke="#ddb892" strokeWidth="0.8" />
          <rect x="70" y="212" width="55" height="8" rx="2" fill="#ede0d4" stroke="#ddb892" strokeWidth="0.8" />
          <rect x="132" y="212" width="48" height="8" rx="2" fill="#ede0d4" stroke="#ddb892" strokeWidth="0.8" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       6. ANDRADE MARKETING: Header con foto a la derecha y doble divisor azul
       ------------------------------------------------------------------------- */
    case 'andrade-marketing':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          {/* Header con nombre a la izquierda y foto rectangular a la derecha */}
          <rect x="14" y="20" width="115" height="10" rx="2" fill="#0f172a" />
          <rect x="14" y="34" width="80" height="5" rx="1.5" fill="#2563eb" />
          <rect x="14" y="44" width="125" height="3.5" rx="1" fill="#64748b" />
          <rect x="166" y="18" width="30" height="38" rx="3" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <circle cx="181" cy="37" r="10" fill="#93c5fd" />

          {/* Doble divisor horizontal */}
          <line x1="14" y1="62" x2="196" y2="62" stroke="#1e293b" strokeWidth="1.5" />
          <line x1="14" y1="65" x2="196" y2="65" stroke="#94a3b8" strokeWidth="0.6" />

          {/* Resumen */}
          <rect x="14" y="74" width="65" height="6" rx="1.5" fill="#1e293b" />
          <rect x="14" y="84" width="182" height="3.5" rx="1" fill="#475569" />
          <rect x="14" y="90" width="170" height="3.5" rx="1" fill="#94a3b8" />

          {/* Experiencia Marketing */}
          <rect x="14" y="106" width="95" height="6" rx="1.5" fill="#1e293b" />
          <rect x="14" y="118" width="95" height="5.5" rx="1" fill="#0f172a" />
          <rect x="14" y="126" width="70" height="4" rx="1" fill="#2563eb" />
          <rect x="14" y="133" width="182" height="3.5" rx="1" fill="#64748b" />
          <rect x="14" y="139" width="175" height="3.5" rx="1" fill="#94a3b8" />

          <rect x="14" y="154" width="90" height="5.5" rx="1" fill="#0f172a" />
          <rect x="14" y="162" width="182" height="3.5" rx="1" fill="#64748b" />
          <rect x="14" y="168" width="165" height="3.5" rx="1" fill="#94a3b8" />

          {/* Pills de Marketing & Analytics */}
          <rect x="14" y="190" width="75" height="6" rx="1.5" fill="#1e293b" />
          <rect x="14" y="202" width="40" height="9" rx="4.5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="0.8" />
          <rect x="60" y="202" width="48" height="9" rx="4.5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="0.8" />
          <rect x="114" y="202" width="44" height="9" rx="4.5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="0.8" />
          <rect x="164" y="202" width="32" height="9" rx="4.5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="0.8" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       7. TECH DEVELOPER: Barra terminal dark, tech stack pills y project cards
       ------------------------------------------------------------------------- */
    case 'tech-developer':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          {/* Barra terminal dark superior a sangre */}
          <rect x="0" y="0" width="210" height="46" fill="#0f172a" />
          {/* Botones de ventana mac */}
          <circle cx="16" cy="14" r="3" fill="#ef4444" />
          <circle cx="24" cy="14" r="3" fill="#f59e0b" />
          <circle cx="32" cy="14" r="3" fill="#10b981" />
          <rect x="14" y="24" width="85" height="8" rx="2" fill="#38bdf8" />
          <rect x="105" y="26" width="65" height="5" rx="1" fill="#64748b" />

          {/* Tech Stack Pills */}
          <rect x="14" y="56" width="55" height="5" rx="1" fill={accent} />
          <rect x="14" y="66" width="36" height="9" rx="3" fill="#0284c7" opacity="0.15" stroke="#0284c7" strokeWidth="0.8" />
          <rect x="56" y="66" width="40" height="9" rx="3" fill="#0284c7" opacity="0.15" stroke="#0284c7" strokeWidth="0.8" />
          <rect x="102" y="66" width="38" height="9" rx="3" fill="#0284c7" opacity="0.15" stroke="#0284c7" strokeWidth="0.8" />
          <rect x="146" y="66" width="44" height="9" rx="3" fill="#0284c7" opacity="0.15" stroke="#0284c7" strokeWidth="0.8" />

          {/* Experiencia */}
          <rect x="14" y="86" width="70" height="5" rx="1" fill={accent} />
          <rect x="14" y="96" width="90" height="5" rx="1" fill="#0f172a" />
          <rect x="14" y="104" width="182" height="3.5" rx="1" fill="#475569" />
          <rect x="14" y="110" width="170" height="3.5" rx="1" fill="#94a3b8" />

          {/* Tarjetas de Proyectos en Grid */}
          <rect x="14" y="130" width="75" height="5" rx="1" fill={accent} />
          <rect x="14" y="140" width="86" height="44" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
          <rect x="20" y="146" width="50" height="5" rx="1" fill="#0f172a" />
          <rect x="20" y="154" width="74" height="3.5" rx="1" fill="#64748b" />
          <rect x="20" y="166" width="28" height="6" rx="2" fill="#e2e8f0" />
          <rect x="52" y="166" width="32" height="6" rx="2" fill="#e2e8f0" />

          <rect x="108" y="140" width="88" height="44" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
          <rect x="114" y="146" width="55" height="5" rx="1" fill="#0f172a" />
          <rect x="114" y="154" width="76" height="3.5" rx="1" fill="#64748b" />
          <rect x="114" y="166" width="30" height="6" rx="2" fill="#e2e8f0" />
          <rect x="148" y="166" width="34" height="6" rx="2" fill="#e2e8f0" />

          {/* Educación */}
          <rect x="14" y="196" width="50" height="5" rx="1" fill={accent} />
          <rect x="14" y="206" width="95" height="5" rx="1" fill="#0f172a" />
          <rect x="14" y="213" width="120" height="3.5" rx="1" fill="#64748b" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       8. ATS COMPACT: Máxima densidad 1 columna, líneas limpias y parsing 100%
       ------------------------------------------------------------------------- */
    case 'ats-compact':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          {/* Header 1 columna denso ATS */}
          <rect x="14" y="16" width="182" height="9" rx="1.5" fill="#0f172a" />
          <rect x="14" y="28" width="182" height="4" rx="1" fill="#475569" />
          <line x1="14" y1="36" x2="196" y2="36" stroke="#0f172a" strokeWidth="1.2" />

          {/* Resumen */}
          <rect x="14" y="42" width="75" height="5" rx="1" fill="#0f172a" />
          <line x1="14" y1="49" x2="196" y2="49" stroke="#cbd5e1" strokeWidth="0.8" />
          <rect x="14" y="54" width="182" height="3" rx="0.5" fill="#475569" />
          <rect x="14" y="59" width="176" height="3" rx="0.5" fill="#64748b" />

          {/* Experiencia */}
          <rect x="14" y="70" width="90" height="5" rx="1" fill="#0f172a" />
          <line x1="14" y1="77" x2="196" y2="77" stroke="#cbd5e1" strokeWidth="0.8" />
          <rect x="14" y="83" width="105" height="4.5" rx="1" fill="#1e293b" />
          <rect x="20" y="90" width="176" height="3" rx="0.5" fill="#475569" />
          <rect x="20" y="95" width="172" height="3" rx="0.5" fill="#64748b" />
          <rect x="20" y="100" width="160" height="3" rx="0.5" fill="#64748b" />

          <rect x="14" y="110" width="98" height="4.5" rx="1" fill="#1e293b" />
          <rect x="20" y="117" width="176" height="3" rx="0.5" fill="#475569" />
          <rect x="20" y="122" width="165" height="3" rx="0.5" fill="#64748b" />

          {/* Educación */}
          <rect x="14" y="136" width="60" height="5" rx="1" fill="#0f172a" />
          <line x1="14" y1="143" x2="196" y2="143" stroke="#cbd5e1" strokeWidth="0.8" />
          <rect x="14" y="149" width="115" height="4" rx="0.5" fill="#1e293b" />
          <rect x="14" y="155" width="182" height="3" rx="0.5" fill="#64748b" />

          {/* Skills */}
          <rect x="14" y="168" width="70" height="5" rx="1" fill="#0f172a" />
          <line x1="14" y1="175" x2="196" y2="175" stroke="#cbd5e1" strokeWidth="0.8" />
          <rect x="14" y="181" width="182" height="3" rx="0.5" fill="#475569" />
          <rect x="14" y="186" width="170" height="3" rx="0.5" fill="#64748b" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       9. EDITORIAL SERIF: Tipografía serif imponente, encabezado centrado elegante
       ------------------------------------------------------------------------- */
    case 'editorial-serif':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          {/* Header centrado elegante */}
          <rect x="35" y="20" width="140" height="10" rx="1.5" fill="#1e293b" />
          <rect x="60" y="34" width="90" height="5" rx="1" fill="#64748b" />
          <rect x="45" y="43" width="120" height="3.5" rx="1" fill="#94a3b8" />
          <line x1="16" y1="54" x2="194" y2="54" stroke="#1e293b" strokeWidth="1.5" />

          {/* Perfil */}
          <rect x="16" y="66" width="65" height="6" rx="1" fill="#1e293b" />
          <rect x="16" y="76" width="178" height="3.5" rx="1" fill="#475569" />
          <rect x="16" y="83" width="168" height="3.5" rx="1" fill="#94a3b8" />

          {/* Experiencia */}
          <rect x="16" y="100" width="85" height="6" rx="1" fill="#1e293b" />
          <rect x="16" y="112" width="95" height="5" rx="1" fill="#0f172a" />
          <rect x="16" y="120" width="178" height="3.5" rx="1" fill="#64748b" />
          <rect x="16" y="127" width="165" height="3.5" rx="1" fill="#94a3b8" />

          <rect x="16" y="144" width="90" height="5" rx="1" fill="#0f172a" />
          <rect x="16" y="152" width="178" height="3.5" rx="1" fill="#64748b" />
          <rect x="16" y="159" width="155" height="3.5" rx="1" fill="#94a3b8" />

          {/* Educación */}
          <rect x="16" y="180" width="75" height="6" rx="1" fill="#1e293b" />
          <rect x="16" y="192" width="110" height="5" rx="1" fill="#334155" />
          <rect x="16" y="199" width="140" height="3.5" rx="1" fill="#94a3b8" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       10. TWO COLUMN SIDEBAR: Barra lateral izquierda gris claro con avatar
       ------------------------------------------------------------------------- */
    case 'two-column-sidebar':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          {/* Sidebar a sangre a la izquierda */}
          <rect x="0" y="0" width="68" height="297" fill="#f1f5f9" />

          <circle cx="34" cy="36" r="16" fill={accent} opacity="0.9" />
          <circle cx="34" cy="36" r="11" fill="#ffffff" opacity="0.95" />
          <rect x="10" y="60" width="48" height="6" rx="1.5" fill="#0f172a" />
          <rect x="14" y="70" width="40" height="4" rx="1" fill="#64748b" />

          {/* Sidebar Contacto & Skills */}
          <rect x="10" y="88" width="38" height="4.5" rx="1" fill={accent} />
          <rect x="10" y="97" width="48" height="3.5" rx="1" fill="#64748b" />
          <rect x="10" y="103" width="44" height="3.5" rx="1" fill="#64748b" />

          <rect x="10" y="118" width="38" height="4.5" rx="1" fill={accent} />
          <rect x="10" y="127" width="48" height="8" rx="3" fill="#e2e8f0" />
          <rect x="10" y="139" width="42" height="8" rx="3" fill="#e2e8f0" />
          <rect x="10" y="151" width="48" height="8" rx="3" fill="#e2e8f0" />

          {/* Columna Derecha */}
          <rect x="82" y="20" width="80" height="8" rx="1.5" fill="#0f172a" />
          <rect x="82" y="32" width="60" height="4.5" rx="1" fill="#64748b" />

          <rect x="82" y="50" width="70" height="5.5" rx="1" fill={accent} />
          <line x1="82" y1="58" x2="198" y2="58" stroke="#cbd5e1" strokeWidth="1" />
          <rect x="82" y="66" width="85" height="5" rx="1" fill="#1e293b" />
          <rect x="82" y="74" width="116" height="3.5" rx="1" fill="#64748b" />
          <rect x="82" y="81" width="108" height="3.5" rx="1" fill="#94a3b8" />

          <rect x="82" y="100" width="80" height="5" rx="1" fill="#1e293b" />
          <rect x="82" y="108" width="116" height="3.5" rx="1" fill="#64748b" />
          <rect x="82" y="115" width="102" height="3.5" rx="1" fill="#94a3b8" />

          <rect x="82" y="140" width="55" height="5.5" rx="1" fill={accent} />
          <line x1="82" y1="148" x2="198" y2="148" stroke="#cbd5e1" strokeWidth="1" />
          <rect x="82" y="156" width="90" height="4.5" rx="1" fill="#1e293b" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       11. MODERN: Header con avatar, barra divisoria y pills de skills
       ------------------------------------------------------------------------- */
    case 'modern':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          {/* Header con tarjeta suave y avatar */}
          <rect x="14" y="16" width="182" height="44" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.8" />
          <circle cx="38" cy="38" r="14" fill={accent} opacity="0.9" />
          <rect x="60" y="28" width="90" height="9" rx="2" fill="#1e293b" />
          <rect x="60" y="41" width="60" height="5" rx="1.5" fill="#64748b" />

          {/* Barra divisoria acento */}
          <rect x="14" y="68" width="182" height="3" rx="1.5" fill={accent} />

          {/* Sección Perfil */}
          <rect x="14" y="78" width="60" height="6" rx="1.5" fill={accent} />
          <rect x="14" y="88" width="182" height="3.5" rx="1" fill="#64748b" />
          <rect x="14" y="95" width="165" height="3.5" rx="1" fill="#cbd5e1" />

          {/* Sección Experiencia */}
          <rect x="14" y="110" width="75" height="6" rx="1.5" fill={accent} />
          <rect x="14" y="122" width="90" height="5" rx="1" fill="#1e293b" />
          <rect x="14" y="130" width="182" height="3.5" rx="1" fill="#64748b" />
          <rect x="14" y="137" width="170" height="3.5" rx="1" fill="#cbd5e1" />

          <rect x="14" y="152" width="85" height="5" rx="1" fill="#1e293b" />
          <rect x="14" y="160" width="182" height="3.5" rx="1" fill="#64748b" />

          {/* Sección Skills con pills */}
          <rect x="14" y="184" width="55" height="6" rx="1.5" fill={accent} />
          <rect x="14" y="196" width="38" height="9" rx="4" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="0.8" />
          <rect x="58" y="196" width="46" height="9" rx="4" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="0.8" />
          <rect x="110" y="196" width="36" height="9" rx="4" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="0.8" />
          <rect x="152" y="196" width="44" height="9" rx="4" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="0.8" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       12. CLASSIC: Clásico centrado tradicional con doble divisor horizontal
       ------------------------------------------------------------------------- */
    case 'classic':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          {/* Header centrado clásico */}
          <rect x="45" y="20" width="120" height="10" rx="2" fill="#0f172a" />
          <rect x="65" y="34" width="80" height="5" rx="1.5" fill="#475569" />
          <rect x="35" y="43" width="140" height="3.5" rx="1" fill="#94a3b8" />

          {/* Doble línea horizontal */}
          <line x1="14" y1="54" x2="196" y2="54" stroke="#0f172a" strokeWidth="1.5" />
          <line x1="14" y1="57" x2="196" y2="57" stroke="#94a3b8" strokeWidth="0.6" />

          {/* Resumen */}
          <rect x="14" y="66" width="60" height="6" rx="1" fill="#0f172a" />
          <line x1="14" y1="74" x2="196" y2="74" stroke="#cbd5e1" strokeWidth="1" />
          <rect x="14" y="80" width="182" height="3.5" rx="1" fill="#64748b" />
          <rect x="14" y="87" width="170" height="3.5" rx="1" fill="#94a3b8" />

          {/* Experiencia */}
          <rect x="14" y="104" width="85" height="6" rx="1" fill="#0f172a" />
          <line x1="14" y1="112" x2="196" y2="112" stroke="#cbd5e1" strokeWidth="1" />
          <rect x="14" y="120" width="95" height="5" rx="1" fill="#1e293b" />
          <rect x="14" y="128" width="182" height="3.5" rx="1" fill="#64748b" />
          <rect x="14" y="135" width="172" height="3.5" rx="1" fill="#94a3b8" />

          <rect x="14" y="152" width="90" height="5" rx="1" fill="#1e293b" />
          <rect x="14" y="160" width="182" height="3.5" rx="1" fill="#64748b" />

          {/* Educación */}
          <rect x="14" y="186" width="55" height="6" rx="1" fill="#0f172a" />
          <line x1="14" y1="194" x2="196" y2="194" stroke="#cbd5e1" strokeWidth="1" />
          <rect x="14" y="202" width="110" height="5" rx="1" fill="#334155" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       13. MINIMAL: Estilo tipográfico suizo con amplios espacios en blanco
       ------------------------------------------------------------------------- */
    case 'minimal':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          {/* Diseño Suizo Minimalista */}
          <rect x="16" y="24" width="105" height="11" rx="2" fill="#0f172a" />
          <rect x="16" y="40" width="65" height="5" rx="1.5" fill="#64748b" />
          <rect x="16" y="50" width="130" height="3.5" rx="1" fill="#94a3b8" />

          {/* Sección 1 */}
          <rect x="16" y="74" width="45" height="5.5" rx="1" fill="#0f172a" />
          <rect x="16" y="86" width="178" height="3.5" rx="1" fill="#475569" />
          <rect x="16" y="93" width="160" height="3.5" rx="1" fill="#94a3b8" />

          {/* Sección Experiencia */}
          <rect x="16" y="114" width="60" height="5.5" rx="1" fill="#0f172a" />
          <rect x="16" y="128" width="80" height="5" rx="1" fill="#1e293b" />
          <rect x="16" y="137" width="178" height="3.5" rx="1" fill="#64748b" />
          <rect x="16" y="144" width="165" height="3.5" rx="1" fill="#94a3b8" />

          <rect x="16" y="164" width="75" height="5" rx="1" fill="#1e293b" />
          <rect x="16" y="173" width="178" height="3.5" rx="1" fill="#64748b" />

          {/* Skills */}
          <rect x="16" y="202" width="50" height="5.5" rx="1" fill="#0f172a" />
          <rect x="16" y="214" width="178" height="3.5" rx="1" fill="#475569" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       14. EXECUTIVE: Header superior oscuro con acento y avatar a la derecha
       ------------------------------------------------------------------------- */
    case 'executive':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          {/* Header Ejecutivo a sangre */}
          <rect x="0" y="0" width="210" height="50" fill="#1e293b" />
          <rect x="16" y="20" width="95" height="9" rx="2" fill="#f8fafc" />
          <rect x="16" y="33" width="65" height="5" rx="1.5" fill="#94a3b8" />
          <circle cx="178" cy="25" r="15" fill={accent} opacity="0.9" />

          {/* Sección 1 */}
          <rect x="14" y="64" width="65" height="6" rx="1.5" fill={accent} />
          <line x1="14" y1="72" x2="196" y2="72" stroke={accent} strokeWidth="1.5" />
          <rect x="14" y="80" width="182" height="3.5" rx="1" fill="#475569" />
          <rect x="14" y="87" width="170" height="3.5" rx="1" fill="#94a3b8" />

          {/* Experiencia */}
          <rect x="14" y="104" width="80" height="6" rx="1.5" fill={accent} />
          <line x1="14" y1="112" x2="196" y2="112" stroke={accent} strokeWidth="1.5" />
          <rect x="14" y="120" width="95" height="5.5" rx="1" fill="#0f172a" />
          <rect x="14" y="128" width="182" height="3.5" rx="1" fill="#64748b" />
          <rect x="14" y="135" width="175" height="3.5" rx="1" fill="#94a3b8" />

          <rect x="14" y="152" width="90" height="5.5" rx="1" fill="#0f172a" />
          <rect x="14" y="160" width="182" height="3.5" rx="1" fill="#64748b" />

          {/* Logros */}
          <rect x="14" y="186" width="75" height="6" rx="1.5" fill={accent} />
          <line x1="14" y1="194" x2="196" y2="194" stroke={accent} strokeWidth="1.5" />
          <rect x="14" y="202" width="182" height="3.5" rx="1" fill="#475569" />
        </svg>
      );

    /* -------------------------------------------------------------------------
       15. CREATIVE: Banner superior colorido y layout de 2 columnas asimétrico
       ------------------------------------------------------------------------- */
    case 'creative':
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          {/* Banner superior colorido a sangre */}
          <rect x="0" y="0" width="210" height="54" fill={accent} />
          <circle cx="36" cy="27" r="16" fill="#ffffff" opacity="0.95" />
          <rect x="60" y="20" width="90" height="9" rx="2" fill="#ffffff" />
          <rect x="60" y="33" width="60" height="5" rx="1.5" fill="#ede9fe" />

          {/* Contenido en dos columnas */}
          <rect x="12" y="66" width="56" height="216" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.8" />
          <rect x="18" y="76" width="38" height="5" rx="1" fill={accent} />
          <rect x="18" y="86" width="44" height="8" rx="3" fill="#ede9fe" />
          <rect x="18" y="98" width="40" height="8" rx="3" fill="#ede9fe" />
          <rect x="18" y="110" width="44" height="8" rx="3" fill="#ede9fe" />

          {/* Columna derecha principal */}
          <rect x="78" y="74" width="65" height="6" rx="1.5" fill={accent} />
          <rect x="78" y="86" width="116" height="3.5" rx="1" fill="#475569" />
          <rect x="78" y="93" width="108" height="3.5" rx="1" fill="#94a3b8" />

          <rect x="78" y="110" width="85" height="5" rx="1" fill="#1e293b" />
          <rect x="78" y="118" width="116" height="3.5" rx="1" fill="#64748b" />
          <rect x="78" y="125" width="105" height="3.5" rx="1" fill="#94a3b8" />

          <rect x="78" y="146" width="80" height="5" rx="1" fill="#1e293b" />
          <rect x="78" y="154" width="116" height="3.5" rx="1" fill="#64748b" />

          <rect x="78" y="178" width="55" height="6" rx="1.5" fill={accent} />
          <rect x="78" y="190" width="110" height="5" rx="1" fill="#1e293b" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 210 297" className={className} aria-hidden="true">
          <rect width="210" height="297" fill="#ffffff" />
          <rect x="14" y="16" width="182" height="40" rx="4" fill="#f1f5f9" />
          <rect x="14" y="66" width="182" height="4" rx="1" fill={accent} />
          <rect x="14" y="80" width="182" height="40" rx="3" fill="#f8fafc" />
          <rect x="14" y="130" width="182" height="50" rx="3" fill="#f8fafc" />
        </svg>
      );
  }
}
