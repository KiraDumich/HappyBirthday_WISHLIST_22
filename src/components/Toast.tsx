import {useEffect} from 'react';
import {AlertCircle, Check, X} from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'warning';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({toast, onDismiss}: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onDismiss, 4200);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 flex justify-center sm:justify-end pointer-events-none"
    >
      <div className="pointer-events-auto flex items-start gap-3 max-w-md w-full sm:w-auto bg-[var(--color-ink)] text-[#FCF9F4] px-4 py-3.5 rounded-sm shadow-xl border border-white/10">
        {toast.tone === 'success' ? (
          <Check className="w-4 h-4 text-[#E6B3BE] shrink-0 mt-0.5" />
        ) : (
          <AlertCircle className="w-4 h-4 text-[#F2B8A2] shrink-0 mt-0.5" />
        )}
        <p className="text-sm leading-snug pr-2">{toast.text}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Скрыть уведомление"
          className="text-white/70 hover:text-white ml-auto shrink-0 p-0.5"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
