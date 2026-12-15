import {MapPin} from 'lucide-react';
import {CutlineLabel, Sticker} from './Stickers';

interface RoadmapStop {
  step: string;
  time: string;
  title: string;
  location: string;
  locationNote?: string;
  description: string;
  arrowLabel?: string;
  stickerSrc: string;
  stickerClass: string;
  secondaryStickerSrc?: string;
  secondaryStickerClass?: string;
}

const ROADMAP_STOPS: RoadmapStop[] = [
  {
    step: 'Точка 01',
    time: '19:50',
    title: 'Сбор возле площадки квеста',
    location: 'Адрес уточним чуть позже (пока заглушка)',
    locationNote: 'скину геометку в наш чат за пару дней',
    description:
      'Встречаемся у входа без опозданий: обнимаемся, любуемся образами, делаем первые кадры и морально готовимся к приключению.',
    arrowLabel: 'идем на квест',
    stickerSrc: '/assets/stickers/halftone-camera.png',
    stickerClass: 'w-28 sm:w-32 -rotate-4',
    secondaryStickerSrc: '/assets/stickers/eye-star.png',
    secondaryStickerClass: 'w-20 sm:w-24 rotate-12',
  },
  {
    step: 'Точка 02',
    time: '20:00 — 21:00',
    title: 'Квест «Пила»',
    location: 'Площадка квеста',
    description:
      'Час адреналина, загадок, командной работы и громких визгов. Спойлер: выбираемся все, а укладка и макияж остаются на месте.',
    arrowLabel: 'отмечаем выживание',
    stickerSrc: '/assets/stickers/leopard.png',
    stickerClass: 'w-24 sm:w-28 -rotate-3',
    secondaryStickerSrc: '/assets/stickers/red-dice.png',
    secondaryStickerClass: 'w-16 sm:w-20 rotate-12',
  },
  {
    step: 'Точка 03',
    time: '21:30 — до ...',
    title: 'Киса бар',
    location: 'Коктейли · танцы · тосты',
    description:
      'Переводим дух, заказываем любимые коктейли, загадываем желания, танцуем и празднуем мои 22 до самого закрытия (или рассвета).',
    stickerSrc: '/assets/stickers/martini.png',
    stickerClass: 'w-20 sm:w-24 rotate-6',
    secondaryStickerSrc: '/assets/stickers/disco-heart.png',
    secondaryStickerClass: 'w-24 sm:w-28 -rotate-6',
  },
];

function DesktopArrow({label}: {label: string}) {
  return (
    <div
      aria-hidden="true"
      className="hidden lg:flex flex-col items-center justify-center px-1 shrink-0 w-24 xl:w-28"
    >
      <span className="text-[11px] font-medium text-[var(--color-wine)] mb-2 text-center leading-tight">
        {label}
      </span>
      <svg
        viewBox="0 0 110 34"
        fill="none"
        className="w-full h-8 text-[var(--color-wine)]"
      >
        <path
          d="M4 22 C 30 6, 72 6, 98 18"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeDasharray="5 4"
          strokeLinecap="round"
        />
        <path
          d="M90 11 L 101 19 L 89 25"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function MobileArrow({label}: {label: string}) {
  return (
    <div
      aria-hidden="true"
      className="flex lg:hidden items-center justify-center gap-3 py-3 text-[var(--color-wine)]"
    >
      <svg viewBox="0 0 32 48" fill="none" className="w-6 h-11 shrink-0">
        <path
          d="M16 3 C 12 16, 20 28, 16 42"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        <path
          d="M10 35 L 16 44 L 22 35"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-xs font-medium tracking-wide">{label}</span>
    </div>
  );
}

export function RoadmapSection() {
  return (
    <section id="roadmap" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading with bold stickers */}
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-medium text-[var(--color-wine)] mb-2">
              02. План вечера · Road Map
            </p>
            <h2 className="heading-wine-glow font-display text-3xl sm:text-5xl text-[var(--color-ink)] leading-tight">
              Маршрут нашей ночи
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <p className="max-w-sm text-sm text-[var(--color-ink-muted)] leading-relaxed">
              Три главные точки вечера: от первого кадра у квеста до финального
              коктейля в Киса баре.
            </p>
            <Sticker
              src="/assets/stickers/cheers-card.png"
              className="hidden sm:block w-24 md:w-28 rotate-3 shrink-0"
            />
            <Sticker
              src="/assets/stickers/chrome-sparkle.png"
              className="hidden lg:block w-16 -rotate-6 shrink-0"
            />
          </div>
        </div>

        {/* Scrapbook Roadmap Container */}
        <div className="paper-sheet relative rounded-sm p-6 sm:p-10 overflow-visible">
          <CutlineLabel
            text="ROUTE · 19:50 → LATE"
            className="absolute -top-2.5 left-6 sm:left-10"
          />

          <Sticker
            src="/assets/stickers/grunge-butterfly.png"
            className="hidden lg:block absolute -top-9 right-8 w-24 rotate-12 z-20"
          />
          <Sticker
            src="/assets/stickers/pool-ball-7.png"
            className="hidden xl:block absolute -left-8 bottom-24 w-20 -rotate-12 z-20"
          />

          {/* 3-stop connected roadmap */}
          <div className="flex flex-col lg:flex-row items-stretch justify-between gap-2 lg:gap-0">
            {ROADMAP_STOPS.map((stop, idx) => (
              <div
                key={stop.step}
                className="flex flex-col lg:flex-row items-stretch flex-1 min-w-0"
              >
                <article className="card-wine-hover relative flex flex-col justify-between flex-1 bg-[var(--color-paper-100)]/70 border border-[var(--color-border-warm)] p-5 sm:p-6 hover:-translate-y-0.5">
                  <div>
                    {/* Top row: editorial index + tabular time */}
                    <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-dashed border-[var(--color-border-warm)]">
                      <span className="text-xs font-medium text-[var(--color-ink-muted)]">
                        {stop.step}
                      </span>
                      <span className="font-mono-tabular text-lg sm:text-xl font-semibold text-[var(--color-wine)]">
                        {stop.time}
                      </span>
                    </div>

                    {/* Title & Location */}
                    <h3 className="font-display text-2xl text-[var(--color-ink)] mt-5 mb-2.5 leading-snug">
                      {stop.title}
                    </h3>

                    <div className="flex items-start gap-1.5 text-xs sm:text-[13px] text-[var(--color-ink)] font-medium mb-3">
                      <MapPin className="w-3.5 h-3.5 text-[var(--color-wine)] shrink-0 mt-0.5" />
                      <div>
                        <span>{stop.location}</span>
                        {stop.locationNote && (
                          <span className="block font-normal text-[var(--color-ink-muted)] mt-0.5">
                            {stop.locationNote}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {stop.description}
                    </p>
                  </div>

                  {/* Bold cut-out stickers anchored cleanly at the bottom of each stop */}
                  <div className="mt-6 pt-4 border-t border-[var(--color-border-warm)]/60 flex items-end justify-between min-h-[100px] gap-2">
                    <Sticker
                      src={stop.stickerSrc}
                      className={stop.stickerClass}
                    />
                    {stop.secondaryStickerSrc && (
                      <Sticker
                        src={stop.secondaryStickerSrc}
                        className={stop.secondaryStickerClass ?? 'w-20'}
                      />
                    )}
                  </div>
                </article>

                {/* Connecting arrow to next stop */}
                {idx < ROADMAP_STOPS.length - 1 && stop.arrowLabel && (
                  <>
                    <DesktopArrow label={stop.arrowLabel} />
                    <MobileArrow label={stop.arrowLabel} />
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Moodboard strip at the bottom of the roadmap with monkeys + cassette + champagne + saturn */}
          <div className="mt-8 pt-8 border-t border-dashed border-[var(--color-border-warm)] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5 sm:gap-6">
              <Sticker
                src="/assets/stickers/monkeys.png"
                className="w-28 sm:w-36 shrink-0 -rotate-2"
              />
              <div>
                <p className="font-display text-xl sm:text-2xl text-[var(--color-ink)] mb-1">
                  Главный дресс-код — сиять
                </p>
                <p className="text-sm text-[var(--color-ink-muted)] max-w-md leading-relaxed">
                  Удобная обувь на квест не помешает, но в баре мы точно будем
                  самыми красивыми. Телефоны заряжаем на 100% заранее!
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 sm:gap-7 md:pr-4 shrink-0">
              <Sticker
                src="/assets/stickers/cassette.png"
                className="w-32 sm:w-38 -rotate-3"
              />
              <Sticker
                src="/assets/stickers/bw-champagne.png"
                className="w-20 sm:w-24 rotate-3"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
