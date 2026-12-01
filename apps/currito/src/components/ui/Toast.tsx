import { useEffect, useState } from 'react';
import { create } from 'zustand';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

interface ToastStore {
  toasts: ToastItem[];
  addToast: (toast: Omit<ToastItem, 'id'>) => string;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  addToast: (toast) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const newItem: ToastItem = { ...toast, id, duration: toast.duration ?? 4000 };
    set((state) => ({ toasts: [...state.toasts, newItem] }));
    return id;
  },
  removeToast: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
  clearToasts: () => set({ toasts: [] }),
}));

/** API imperativa accesible desde cualquier módulo o handler de eventos */
export const toast = {
  success: (message: string, duration = 4000) =>
    useToastStore.getState().addToast({ type: 'success', message, duration }),
  error: (message: string, duration = 6000) =>
    useToastStore.getState().addToast({ type: 'error', message, duration }),
  warning: (message: string, duration = 5000) =>
    useToastStore.getState().addToast({ type: 'warning', message, duration }),
  info: (message: string, duration = 4000) =>
    useToastStore.getState().addToast({ type: 'info', message, duration }),
  dismiss: (id: string) => useToastStore.getState().removeToast(id),
};

function ToastMessage({ toastItem }: { toastItem: ToastItem }) {
  const [isPaused, setIsPaused] = useState(false);
  const removeToast = useToastStore((s) => s.removeToast);

  useEffect(() => {
    if (!toastItem.duration || toastItem.duration <= 0 || isPaused) return;

    const timer = window.setTimeout(() => {
      removeToast(toastItem.id);
    }, toastItem.duration);

    return () => window.clearTimeout(timer);
  }, [toastItem.id, toastItem.duration, isPaused, removeToast]);

  const icons = {
    success: <CheckCircle2 className="toast-icon toast-icon--success" aria-hidden="true" size={18} />,
    error: <AlertCircle className="toast-icon toast-icon--error" aria-hidden="true" size={18} />,
    warning: <AlertTriangle className="toast-icon toast-icon--warning" aria-hidden="true" size={18} />,
    info: <Info className="toast-icon toast-icon--info" aria-hidden="true" size={18} />,
  };

  const isError = toastItem.type === 'error';

  return (
    <div
      className={`toast-item toast-item--${toastItem.type}`}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="toast-icon-wrap">{icons[toastItem.type]}</div>
      <div className="toast-content">{toastItem.message}</div>
      <button
        type="button"
        className="toast-close"
        onClick={() => removeToast(toastItem.id)}
        aria-label="Cerrar notificación"
      >
        <X size={15} aria-hidden="true" />
      </button>
    </div>
  );
}

export function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts);

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-label="Notificaciones del sistema">
      {toasts.map((item) => (
        <ToastMessage key={item.id} toastItem={item} />
      ))}
    </div>
  );
}
