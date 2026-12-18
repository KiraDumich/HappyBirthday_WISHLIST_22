import {useState} from 'react';
import {ArrowDown, Maximize2, X} from 'lucide-react';
import {assetUrl} from '../lib/assets';
import {CutlineLabel, MaskingTape, Sticker} from './Stickers';

interface InvitationSectionProps {
  onJumpToWishlist: () => void;
  onJumpToRoadmap: () => void;
}

const POSTER_URL = assetUrl('/assets/poster-clean.png');

export function InvitationSection({
  onJumpToWishlist,
  onJumpToRoadmap,
}: InvitationSectionProps) {
  const [posterZoomOpen, setPosterZoomOpen] = useState(false);
  const [titleImgFailed, setTitleImgFailed] = useState(false);

  return (
    <section id="invitation" className="relative pt-8 pb-16 sm:pt-12 sm:pb-24">
      {/* Volumetric chrome INVITATION hero banner + 22 JAN */}
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 mb-8 sm:mb-12">
        <div className="flex flex-col items-center text-center">
          <h1 className="sr-only">INVITATION — 22 JAN</h1>

          {/* Clean non-overlapping flanking stars on left and right of INVITATION */}
          <div className="flex items-center justify-center gap-4 sm:gap-7 md:gap-10 w-full">
            <div className="hidden sm:flex flex-col items-center gap-3 shrink-0">
              <Sticker
                src="/assets/stickers/red-silver-star.png"
                className="w-16 md:w-22 lg:w-26 -rotate-12"
                eager
              />
              <Sticker
                src="/assets/stickers/chrome-star.png"
                className="w-10 md:w-12 rotate-12 -ml-6"
                eager
              />
            </div>

            {!titleImgFailed ? (
              <div className="w-full max-w-[680px] min-w-0 px-1">
                <img
                  src={assetUrl('/assets/stickers/invitation-title.png')}
                  alt="INVITATION"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  onError={() => setTitleImgFailed(true)}
                  className="invitation-wine-glow w-full h-auto mx-auto select-none"
                />
              </div>
            ) : (
              <div className="heading-wine-glow font-display text-5xl sm:text-7xl tracking-tight text-[var(--color-ink)] hover:scale-[1.035]">
                INVITATION
              </div>
            )}

            <div className="hidden sm:flex flex-col items-center gap-3 shrink-0">
              <Sticker
                src="/assets/stickers/chrome-sparkle.png"
                className="w-14 md:w-18 lg:w-22 rotate-6"
                eager
              />
              <Sticker
                src="/assets/stickers/burgundy-star.png"
                className="w-9 md:w-11 -rotate-12 ml-6"
                eager
              />
            </div>
          </div>

          <p className="heading-wine-glow mt-4 font-display text-2xl sm:text-4xl tracking-[0.14em] text-[var(--color-wine)]">
            22 JAN
          </p>
        </div>
      </div>

      {/* Main scrapbook invitation sheet: Poster FIRST, then Invitation Text */}
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div className="cutline-sheet relative rounded-sm p-5 sm:p-10 lg:p-12 overflow-visible">
          <CutlineLabel
            text="BIRTHDAY EDITION · 22 JAN"
            className="inline-flex absolute -bottom-2.5 right-6 sm:right-10"
          />

          {/* Torn zebra paper corner accent */}
          <div className="pointer-events-none select-none absolute top-0 right-0 w-24 sm:w-32 lg:w-40 overflow-hidden opacity-90">
            <img
              src={assetUrl('/assets/stickers/zebra-corner.png')}
              alt=""
              aria-hidden="true"
              draggable={false}
              referrerPolicy="no-referrer"
              className="w-full h-auto -scale-x-100 object-contain"
            />
          </div>

          {/* Generously sized die-cut stickers framing the invitation sheet */}
          <Sticker
            src="/assets/stickers/zebra-star.png"
            className="hidden lg:block absolute -top-11 right-28 w-24 rotate-12 z-20"
            eager
          />
          <Sticker
            src="/assets/stickers/disco-heart.png"
            className="hidden xl:block absolute -left-14 top-20 w-32 -rotate-12 z-20"
            eager
          />
          <Sticker
            src="/assets/stickers/disco-ball.png"
            className="hidden lg:block absolute -right-10 top-1/3 w-26 z-20"
            eager
          />
          <Sticker
            src="/assets/stickers/safety-pin-heart.png"
            className="hidden xl:block absolute -right-12 bottom-20 w-28 rotate-12 z-20"
          />
          <Sticker
            src="/assets/stickers/grunge-cherries.png"
            className="hidden xl:block absolute -left-12 -bottom-10 w-28 -rotate-6 z-20"
          />

          <div className="flex flex-col gap-10 lg:gap-12 relative z-10">
            {/* 1. FIRST: The Birthday Poster */}
            <div className="w-full">
              <div className="relative group">
                <MaskingTape className="absolute -top-3 left-6 sm:left-10 -rotate-6 z-20" />
                <MaskingTape className="absolute -top-3 right-8 sm:right-12 rotate-6 z-20" />

                <div className="card-wine-hover relative bg-white p-2 sm:p-3.5 border border-[var(--color-border-warm)] shadow-[0_14px_34px_-12px_rgba(28,20,20,0.22)] group-hover:scale-[1.005]">
                  <div className="relative overflow-hidden bg-[var(--color-paper-100)]">
                    <img
                      src={POSTER_URL}
                      alt="Постер приглашения на 22-летие с фотографией именинницы"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block object-contain"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setPosterZoomOpen(true)}
                    aria-label="Увеличить постер"
                    className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-ink)]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition-colors duration-150 hover:bg-[var(--color-wine)]"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="whitespace-nowrap">Покрупнее</span>
                  </button>
                </div>

                <Sticker
                  src="/assets/stickers/kiss-print.png"
                  className="hidden sm:block absolute -bottom-8 -left-6 w-24 -rotate-12 z-20"
                />
                <Sticker
                  src="/assets/stickers/star-balloon.png"
                  className="hidden sm:block absolute -bottom-10 -right-5 w-22 rotate-6 z-20"
                />
              </div>
            </div>

            {/* 2. SECOND: Invitation Copy & Party Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4 border-t border-dashed border-[var(--color-border-warm)]">
              <div className="lg:col-span-7">
                <h2 className="heading-wine-glow font-display text-3xl sm:text-4xl leading-[1.12] text-[var(--color-ink)] mb-4">
                  Приглашаю тебя, дорогая, отмечать мои 22!!!
                </h2>

                <div className="space-y-3.5 text-[15px] sm:text-base leading-relaxed text-[var(--color-ink-muted)]">
                  <p>
                    Привет, моя хорошая! В этом году хочется по-настоящему girl-only
                    party с весельем, сплетнями, коктейлями и кучей фотографий на
                    вспышку!
                  </p>
                  <p>
                    Сначала проверим нервы и командный дух на квесте «Пила», а сразу
                    после отправимся отмечать выживание в Киса бар — поднимать бокалы,
                    танцевать и болтать обо всём на свете.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 mt-7">
                  <button
                    type="button"
                    onClick={onJumpToWishlist}
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[var(--color-wine)] px-6 py-3 text-sm font-semibold text-[#FCF9F4] transition-colors duration-150 hover:bg-[var(--color-wine-dark)] whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    <span>Открыть вишлист</span>
                    <ArrowDown className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={onJumpToRoadmap}
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[var(--color-ink)] underline decoration-[var(--color-border-warm)] underline-offset-4 transition-colors duration-150 hover:text-[var(--color-wine)] hover:decoration-[var(--color-wine)] whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    <span>План вечера</span>
                  </button>

                  <div className="hidden sm:flex items-center gap-2 ml-auto">
                    <Sticker
                      src="/assets/stickers/chrome-cherries.png"
                      className="w-16 rotate-6"
                    />
                    <Sticker
                      src="/assets/stickers/red-dice.png"
                      className="w-14 -rotate-12"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <dl className="divide-y divide-[var(--color-border-warm)] border-y border-[var(--color-border-warm)] text-sm">
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-[var(--color-ink-muted)] shrink-0">Дата</dt>
                    <dd className="font-mono-tabular font-semibold text-[var(--color-wine)] text-right">
                      22 января
                    </dd>
                  </div>
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-[var(--color-ink-muted)] shrink-0">Формат</dt>
                    <dd className="font-medium text-[var(--color-ink)] text-right">
                      Girls Only
                    </dd>
                  </div>
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-[var(--color-ink-muted)] shrink-0">Начало</dt>
                    <dd className="font-mono-tabular font-medium text-[var(--color-ink)] text-right">
                      19:50
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Poster Fullscreen Lightbox */}
      {posterZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Постер приглашения"
          onClick={() => setPosterZoomOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-[var(--color-paper-50)] p-2 sm:p-4 rounded-sm shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPosterZoomOpen(false)}
              aria-label="Закрыть просмотр"
              className="absolute -top-11 right-0 inline-flex items-center gap-1.5 text-sm font-medium text-white/90 hover:text-white min-h-[40px] px-2"
            >
              <span>Закрыть</span>
              <X className="w-5 h-5" />
            </button>
            <img
              src={POSTER_URL}
              alt="Постер приглашения на 22-летие в полном размере"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[82vh] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
