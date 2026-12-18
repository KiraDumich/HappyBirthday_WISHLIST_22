import {Check, ExternalLink, Loader2} from 'lucide-react';
import type {WishItem, WishSectionMeta} from '../data/wishes';
import {assetUrl} from '../lib/assets';
import {Sticker} from './Stickers';

interface WishSectionProps {
  section: WishSectionMeta;
  items: WishItem[];
  reservedIds: Set<string>;
  pendingGiftId: string | null;
  onReserveClick: (gift: WishItem) => void;
  onCancelClick: (gift: WishItem) => void;
}

const SECTION_STICKERS: Record<
  WishSectionMeta['id'],
  {
    topRight: string;
    topRightClass: string;
    topRightAccent?: string;
    topRightAccentClass?: string;
    bottomLeft?: string;
    bottomLeftClass?: string;
  }
> = {
  certificates: {
    topRight: '/assets/stickers/bow.png',
    topRightClass: 'w-24 sm:w-28 -top-9 right-5 rotate-6',
    topRightAccent: '/assets/stickers/pool-ball-7.png',
    topRightAccentClass: 'w-14 sm:w-18 -top-6 right-32 -rotate-12',
    bottomLeft: '/assets/stickers/safety-pin-heart.png',
    bottomLeftClass: 'w-22 sm:w-26 -bottom-9 -left-8 -rotate-12',
  },
  marketplaces: {
    topRight: '/assets/stickers/red-silver-star.png',
    topRightClass: 'w-24 sm:w-28 -top-10 right-4 rotate-12',
    topRightAccent: '/assets/stickers/grunge-cherries.png',
    topRightAccentClass: 'w-18 sm:w-22 -top-8 right-32 -rotate-6',
    bottomLeft: '/assets/stickers/denim-star.png',
    bottomLeftClass: 'w-20 sm:w-24 -bottom-8 -left-7 -rotate-12',
  },
  farpost: {
    topRight: '/assets/stickers/kiss-print.png',
    topRightClass: 'w-22 sm:w-26 -top-8 right-5 -rotate-6',
    topRightAccent: '/assets/stickers/chrome-pillow-star.png',
    topRightAccentClass: 'w-16 sm:w-20 -top-7 right-32 rotate-12',
    bottomLeft: '/assets/stickers/red-dice.png',
    bottomLeftClass: 'w-22 sm:w-24 -bottom-8 -left-7 -rotate-12',
  },
};

export function WishSection({
  section,
  items,
  reservedIds,
  pendingGiftId,
  onReserveClick,
  onCancelClick,
}: WishSectionProps) {
  const reservedCount = items.filter((item) => reservedIds.has(item.id)).length;
  const freeCount = items.length - reservedCount;
  const decor = SECTION_STICKERS[section.id];

  return (
    <section
      aria-labelledby={`section-${section.id}`}
      className="paper-sheet card-wine-hover relative rounded-sm overflow-visible"
    >
      {/* Tasteful cut-out stickers anchored to outer sheet corners */}
      <Sticker
        src={decor.topRight}
        className={`hidden sm:block absolute z-20 ${decor.topRightClass}`}
      />
      {decor.topRightAccent && (
        <Sticker
          src={decor.topRightAccent}
          className={`hidden md:block absolute z-20 ${decor.topRightAccentClass}`}
        />
      )}
      {decor.bottomLeft && (
        <Sticker
          src={decor.bottomLeft}
          className={`hidden lg:block absolute z-20 ${decor.bottomLeftClass}`}
        />
      )}

      {/* Sheet Header */}
      <div className="px-5 py-6 sm:px-8 sm:py-7 border-b border-[var(--color-border-warm)] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs text-[var(--color-ink-muted)] mb-1.5">
            <span className="font-mono-tabular font-medium text-[var(--color-wine)]">
              {section.number}.
            </span>
            <span>Категория вишлиста</span>
          </div>
          <h3
            id={`section-${section.id}`}
            className="font-display text-2xl sm:text-3xl text-[var(--color-ink)]"
          >
            {section.title}
          </h3>
          <p className="text-sm text-[var(--color-ink-muted)] mt-1">
            {section.subtitle}
          </p>
        </div>

        {/* Clean unboxed tabular counts */}
        <div className="font-mono-tabular text-xs sm:text-[13px] text-[var(--color-ink-muted)] flex items-center gap-2 shrink-0 sm:pr-28 md:pr-44">
          <span>Свободно {freeCount}</span>
          <span aria-hidden="true">·</span>
          <span>Занято {reservedCount}</span>
        </div>
      </div>

      {/* Desktop 3-column Table (Товар / Ссылка / Статус) */}
      <div className="hidden md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--color-border-warm)] bg-[var(--color-paper-100)]/70 text-xs font-semibold text-[var(--color-ink-muted)]">
              <th scope="col" className="py-3.5 pl-8 pr-4 w-[56%]">
                Подарок
              </th>
              <th scope="col" className="py-3.5 px-4 w-[18%]">
                Ссылка
              </th>
              <th scope="col" className="py-3.5 pl-4 pr-8 w-[26%] text-right">
                Статус
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border-warm)]/80">
            {items.map((item) => {
              const isReserved = reservedIds.has(item.id);
              const isPending = pendingGiftId === item.id;

              return (
                <tr
                  key={item.id}
                  className={`transition-colors duration-150 ${
                    isReserved
                      ? 'bg-[var(--color-paper-200)]/55'
                      : 'hover:bg-[var(--color-wine)]/[0.04]'
                  }`}
                >
                  {/* Title & Note */}
                  <td className="py-4 pl-8 pr-4 align-middle">
                    <div className="flex items-start gap-2.5">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[15px] font-medium leading-snug ${
                              isReserved
                                ? 'line-through text-[var(--color-ink-muted)]'
                                : 'text-[var(--color-ink)]'
                            }`}
                          >
                            {item.title}
                          </span>
                          {item.isPriority && !isReserved && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-wine)] whitespace-nowrap">
                              <img
                                src={assetUrl('/assets/stickers/burgundy-star.png')}
                                alt=""
                                aria-hidden="true"
                                className="w-3.5 h-3.5 object-contain"
                              />
                              <span>Очень хочу!</span>
                            </span>
                          )}
                        </div>
                        {item.note && (
                          <p className="text-[13px] text-[var(--color-ink-muted)] mt-1 leading-relaxed">
                            {item.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Link */}
                  <td className="py-4 px-4 align-middle">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4 transition-colors duration-150 whitespace-nowrap ${
                          isReserved
                            ? 'text-[var(--color-ink-muted)] decoration-[var(--color-border-warm)] hover:text-[var(--color-ink)]'
                            : 'text-[var(--color-wine)] decoration-[var(--color-wine)]/40 hover:decoration-[var(--color-wine)]'
                        }`}
                      >
                        <span>Открыть</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    ) : (
                      <span className="text-xs text-[var(--color-ink-muted)]">
                        На твой выбор
                      </span>
                    )}
                  </td>

                  {/* Status / Action */}
                  <td className="py-4 pl-4 pr-8 align-middle text-right">
                    {isReserved ? (
                      <div className="inline-flex items-center justify-end gap-3">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-ink-muted)] whitespace-nowrap">
                          <Check className="w-3.5 h-3.5 text-[var(--color-wine)]" />
                          <span>Занято</span>
                        </span>
                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() => onCancelClick(item)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[var(--color-border-warm)] bg-[var(--color-paper-50)] px-3 py-1.5 text-xs font-semibold text-[var(--color-ink)] transition-colors duration-150 hover:border-[var(--color-wine)] hover:text-[var(--color-wine)] disabled:opacity-50 whitespace-nowrap shrink-0 min-h-[36px]"
                        >
                          {isPending && (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          )}
                          <span>Снять бронь</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => onReserveClick(item)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-[var(--color-wine)] px-4 py-2 text-xs font-semibold text-[#FCF9F4] transition-colors duration-150 hover:bg-[var(--color-wine-dark)] disabled:opacity-50 whitespace-nowrap shrink-0 min-h-[40px]"
                      >
                        {isPending && (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        )}
                        <span>Занять подарок</span>
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked List (min-h-[44px] touch controls, zero horizontal scroll) */}
      <ul className="md:hidden divide-y divide-[var(--color-border-warm)]/80">
        {items.map((item) => {
          const isReserved = reservedIds.has(item.id);
          const isPending = pendingGiftId === item.id;

          return (
            <li
              key={item.id}
              className={`p-5 transition-colors duration-150 ${
                isReserved ? 'bg-[var(--color-paper-200)]/55' : ''
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <h4
                  className={`text-[15px] font-semibold leading-snug ${
                    isReserved
                      ? 'line-through text-[var(--color-ink-muted)]'
                      : 'text-[var(--color-ink)]'
                  }`}
                >
                  {item.title}
                </h4>
                {item.isPriority && !isReserved && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-wine)] whitespace-nowrap">
                    <img
                      src={assetUrl('/assets/stickers/burgundy-star.png')}
                      alt=""
                      aria-hidden="true"
                      className="w-3.5 h-3.5 object-contain"
                    />
                    <span>Очень хочу!</span>
                  </span>
                )}
              </div>

              {item.note && (
                <p className="text-[13px] text-[var(--color-ink-muted)] mt-1.5 leading-relaxed">
                  {item.note}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-wine)] underline underline-offset-4 min-h-[44px] pr-2"
                  >
                    <span>Открыть ссылку</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-[var(--color-ink-muted)]">
                    На твой выбор
                  </span>
                )}

                {isReserved ? (
                  <div className="flex items-center gap-3 ml-auto">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-ink-muted)]">
                      <Check className="w-3.5 h-3.5 text-[var(--color-wine)]" />
                      <span>Занято</span>
                    </span>
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => onCancelClick(item)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[var(--color-border-warm)] bg-[var(--color-paper-50)] px-4 py-2 text-xs font-semibold text-[var(--color-ink)] hover:border-[var(--color-wine)] hover:text-[var(--color-wine)] disabled:opacity-50 min-h-[44px] whitespace-nowrap"
                    >
                      {isPending && (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      )}
                      <span>Снять бронь</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => onReserveClick(item)}
                    className="ml-auto inline-flex items-center justify-center gap-1.5 rounded-sm bg-[var(--color-wine)] px-5 py-2.5 text-sm font-semibold text-[#FCF9F4] hover:bg-[var(--color-wine-dark)] disabled:opacity-50 min-h-[44px] whitespace-nowrap"
                  >
                    {isPending && (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    )}
                    <span>Занять подарок</span>
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
