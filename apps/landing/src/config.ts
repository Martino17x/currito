// Configuración central de la landing.

// URL de la app (editor). En desarrollo local apunta a localhost; en producción usa la URL desplegada.
export const APP_URL = import.meta.env.DEV
  ? 'http://localhost:5174'
  : 'https://curri-4j4a3ma48-martino-costigliolos-projects.vercel.app';

export const REPO_URL = 'https://github.com/Martino17x/currito';

// TODO: reemplazar por el Payment Link real (Stripe / Mercado Pago) al configurar el cobro.
export const PAYMENT_LINK = '#';

