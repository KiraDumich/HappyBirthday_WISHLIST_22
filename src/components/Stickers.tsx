import {useState} from 'react';
import {Scissors} from 'lucide-react';
import {assetUrl} from '../lib/assets';

interface StickerProps {
  src: string;
  alt?: string;
  className?: string;
  eager?: boolean;
}

/**
 * Renders a cut-out scrapbook sticker with realistic paper drop shadow
 * and zero-broken-image graceful fallback.
 */
export function Sticker({src, alt = '', className = '', eager = false}: StickerProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return null;
  }

  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      aria-hidden={alt === '' ? true : undefined}
      draggable={false}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`select-none pointer-events-none sticker-shadow ${className}`}
    />
  );
}

/**
 * Editorial "ВЫРЕЗАТЬ ПО ЛИНИИ" scissors stamp echoing the birthday poster border.
 */
export function CutlineLabel({
  text = 'ВЫРЕЗАТЬ ПО ЛИНИИ',
  className = '',
}: {
  text?: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center gap-1.5 bg-[var(--color-paper-50)] px-2 text-[10px] font-mono tracking-[0.16em] text-[var(--color-ink-muted)] select-none ${className}`}
    >
      <Scissors className="w-3 h-3 text-[var(--color-ink)]" strokeWidth={1.6} />
      <span>{text}</span>
    </span>
  );
}

/**
 * Small masking tape strip used to pin the printed birthday poster onto the canvas.
 */
export function MaskingTape({className = ''}: {className?: string}) {
  return (
    <span
      aria-hidden="true"
      className={`masking-tape pointer-events-none select-none block h-6 w-20 sm:w-24 ${className}`}
    />
  );
}
