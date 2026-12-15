import {useEffect, useRef, useState, type FormEvent} from 'react';
import {Loader2, X} from 'lucide-react';
import type {WishItem} from '../data/wishes';
import type {ActionResult} from '../hooks/useReservations';

export interface ActiveReservationModal {
  mode: 'reserve' | 'cancel';
  gift: WishItem;
}

interface ReservationModalProps {
  modal: ActiveReservationModal | null;
  onClose: () => void;
  onSubmit: (gift: WishItem, mode: 'reserve' | 'cancel', code: string) => Promise<ActionResult>;
}

export function ReservationModal({modal, onClose, onSubmit}: ReservationModalProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!modal) {
      setCode('');
      setError(null);
      setIsSubmitting(false);
      return;
    }

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [modal, isSubmitting, onClose]);

  if (!modal) return null;

  const isReserve = modal.mode === 'reserve';

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setError(null);
    setIsSubmitting(true);

    const result = await onSubmit(modal.gift, modal.mode, code);

    if (!result.ok && !result.conflict) {
      setError(result.error ?? 'Произошла ошибка. Попробуй ещё раз.');
      setIsSubmitting(false);
      return;
    }

    setIsSubmitting(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={() => {
        if (!isSubmitting) onClose();
      }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1414]/65 sm:p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md bg-[var(--color-paper-50)] border-t sm:border border-[var(--color-border-warm)] rounded-t-xl sm:rounded-sm shadow-2xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-xs font-medium text-[var(--color-wine)] mb-1">
              {isReserve ? 'Бронирование подарка' : 'Отмена брони'}
            </p>
            <h3
              id="reservation-modal-title"
              className="font-display text-2xl text-[var(--color-ink)] leading-snug"
            >
              {isReserve ? 'Занять этот подарок?' : 'Снять бронь?'}
            </h3>
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            aria-label="Закрыть окно"
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 -mt-2 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-[var(--color-paper-100)] border border-[var(--color-border-warm)] px-4 py-3 mb-5">
          <p className="text-sm font-semibold text-[var(--color-ink)] leading-snug">
            {modal.gift.title}
          </p>
          {modal.gift.note && (
            <p className="text-xs text-[var(--color-ink-muted)] mt-1">
              {modal.gift.note}
            </p>
          )}
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="secret-code-input"
              className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
            >
              {isReserve ? 'Придумай кодовое слово' : 'Введи своё кодовое слово'}
            </label>
            <input
              ref={inputRef}
              id="secret-code-input"
              type="text"
              autoComplete="off"
              autoCorrect="off"
              value={code}
              disabled={isSubmitting}
              onChange={(e) => {
                setCode(e.target.value);
                if (error) setError(null);
              }}
              placeholder={isReserve ? 'Например: мартини22 или твоё имя' : 'То слово, которое вводила при брони'}
              className="w-full rounded-sm border border-[var(--color-border-warm)] bg-white px-3.5 py-2.5 text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60 focus:border-[var(--color-wine)] focus:outline-none disabled:opacity-60 min-h-[44px]"
            />
            <p className="mt-1.5 text-xs text-[var(--color-ink-muted)] leading-relaxed">
              {isReserve
                ? 'Запомни его — оно понадобится только если передумаешь и захочешь освободить подарок. Регистр букв не важен.'
                : 'Если слово совпадёт, подарок снова станет доступен другим гостям.'}
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="text-xs font-medium text-[var(--color-wine)] bg-[var(--color-wine)]/8 border border-[var(--color-wine)]/25 px-3 py-2.5"
            >
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-sm border border-[var(--color-border-warm)] px-4 py-2.5 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-paper-100)] disabled:opacity-50 min-h-[44px] whitespace-nowrap"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={isSubmitting || code.trim().length < 2}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[var(--color-wine)] px-5 py-2.5 text-sm font-semibold text-[#FCF9F4] hover:bg-[var(--color-wine-dark)] disabled:opacity-50 min-h-[44px] whitespace-nowrap"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{isReserve ? 'Забронировать' : 'Снять бронь'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
