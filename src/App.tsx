import {useCallback, useMemo, useState} from 'react';
import {RefreshCw} from 'lucide-react';
import {
  WISHES,
  WISH_SECTIONS,
  type WishCategory,
  type WishItem,
} from './data/wishes';
import {useReservations} from './hooks/useReservations';
import {InvitationSection} from './components/InvitationSection';
import {RoadmapSection} from './components/RoadmapSection';
import {FriendsSection} from './components/FriendsSection';
import {WishSection} from './components/WishSection';
import {
  ReservationModal,
  type ActiveReservationModal,
} from './components/ReservationModal';
import {Toast, type ToastMessage} from './components/Toast';
import {Sticker} from './components/Stickers';

type CategoryFilter = 'all' | WishCategory;

export default function App() {
  const {
    reservedIds,
    isLoading,
    loadError,
    pendingGiftId,
    reserveGift,
    cancelReservation,
    refreshReservations,
  } = useReservations();

  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [activeModal, setActiveModal] = useState<ActiveReservationModal | null>(
    null,
  );
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((text: string, tone: ToastMessage['tone']) => {
    setToast({id: Date.now(), text, tone});
  }, []);

  const groupedWishes = useMemo(() => {
    const map: Record<WishCategory, WishItem[]> = {
      certificates: [],
      marketplaces: [],
      farpost: [],
    };
    for (const item of WISHES) {
      map[item.category].push(item);
    }
    return map;
  }, []);

  const stats = useMemo(() => {
    const total = WISHES.length;
    const reserved = WISHES.filter((w) => reservedIds.has(w.id)).length;
    return {
      total,
      reserved,
      free: total - reserved,
    };
  }, [reservedIds]);

  const visibleSections = useMemo(() => {
    if (activeFilter === 'all') return WISH_SECTIONS;
    return WISH_SECTIONS.filter((s) => s.id === activeFilter);
  }, [activeFilter]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleModalSubmit = useCallback(
    async (gift: WishItem, mode: 'reserve' | 'cancel', code: string) => {
      const result =
        mode === 'reserve'
          ? await reserveGift(gift.id, code)
          : await cancelReservation(gift.id, code);

      if (result.ok && result.message) {
        showToast(result.message, 'success');
      } else if (result.conflict && result.message) {
        showToast(result.message, 'warning');
      }

      return result;
    },
    [reserveGift, cancelReservation, showToast],
  );

  return (
    <div className="min-h-screen flex flex-col text-[var(--color-ink)]">
      {/* Top Bar — 3-zone editorial contract */}
      <header className="sticky top-0 z-40 h-16 bg-[var(--color-canvas)]/92 backdrop-blur-md border-b border-[var(--color-border-warm)]">
        <div className="mx-auto max-w-6xl h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line wordmark */}
          <a
            href="#invitation"
            className="font-display text-lg sm:text-xl tracking-tight text-[var(--color-ink)] whitespace-nowrap shrink-0"
          >
            Kirusha&apos;s 22 Birthday
          </a>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Навигация по странице"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--color-ink-muted)]"
          >
            <a
              href="#invitation"
              className="hover:text-[var(--color-wine)] transition-colors whitespace-nowrap shrink-0"
            >
              Приглашение
            </a>
            <a
              href="#roadmap"
              className="hover:text-[var(--color-wine)] transition-colors whitespace-nowrap shrink-0"
            >
              План вечера
            </a>
            <a
              href="#friends"
              className="hover:text-[var(--color-wine)] transition-colors whitespace-nowrap shrink-0"
            >
              Знакомимся
            </a>
            <a
              href="#wishlist"
              className="hover:text-[var(--color-wine)] transition-colors whitespace-nowrap shrink-0"
            >
              Вишлист
            </a>
          </nav>

          {/* Zone 3: Single primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('wishlist')}
              className="rounded-sm bg-[var(--color-wine)] px-4 py-2 text-xs sm:text-sm font-semibold text-[#FCF9F4] transition-colors duration-150 hover:bg-[var(--color-wine-dark)] whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Выбрать подарок
            </button>
          </div>
        </div>
      </header>

      {/* Main 3-part Landing Page */}
      <main className="flex-1">
        {/* Part 1: Invitation + Birthday Poster */}
        <InvitationSection
          onJumpToWishlist={() => scrollToSection('wishlist')}
          onJumpToRoadmap={() => scrollToSection('roadmap')}
        />

        {/* Hairline editorial divider */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t border-dashed border-[var(--color-border-warm)]" />
        </div>

        {/* Part 2: Evening Road Map */}
        <RoadmapSection />

        {/* Hairline editorial divider */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t border-dashed border-[var(--color-border-warm)]" />
        </div>

        {/* Part 3: Meet the Girls */}
        <FriendsSection />

        {/* Hairline editorial divider */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t border-dashed border-[var(--color-border-warm)]" />
        </div>

        {/* Part 4: Wishlist (Сертификаты, WB, OZON) */}
        <section id="wishlist" className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            {/* Wishlist Header */}
            <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
              <div className="relative">
                <p className="text-xs font-medium text-[var(--color-wine)] mb-2">
                  04. Вишлист · Бронирование подарков
                </p>
                <div className="flex items-center gap-4">
                  <h2 className="heading-wine-glow font-display text-3xl sm:text-5xl text-[var(--color-ink)] leading-tight">
                    Список желаний
                  </h2>
                  <Sticker
                    src="/assets/stickers/beauty-club-star.png"
                    className="hidden sm:block w-20 md:w-24 -rotate-6 shrink-0"
                  />
                </div>
                <p className="mt-2.5 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                  Нажми «Занять подарок» и придумай любое кодовое слово — так
                  подарки не повторятся, а сюрприз останется сюрпризом.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="font-mono-tabular text-xs sm:text-sm text-[var(--color-ink-muted)] flex items-center gap-2">
                  <span>Всего {stats.total}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--color-ink)] font-medium">
                    Свободно {stats.free}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Занято {stats.reserved}</span>
                </div>

                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => void refreshReservations()}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-border-warm)] bg-[var(--color-paper-50)] px-3.5 py-2 text-xs font-semibold text-[var(--color-ink)] transition-colors duration-150 hover:border-[var(--color-wine)] hover:text-[var(--color-wine)] disabled:opacity-50 whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`}
                  />
                  <span>Обновить</span>
                </button>
              </div>
            </div>

            {/* Category filter segmented tabs */}
            <div
              role="tablist"
              aria-label="Категории вишлиста"
              className="flex flex-wrap items-center gap-1.5 mb-8 border-b border-[var(--color-border-warm)] pb-4"
            >
              {(
                [
                  {id: 'all', label: 'Все разделы'},
                  {id: 'certificates', label: 'Сертификаты'},
                  {id: 'marketplaces', label: 'Wildberries / OZON'},
                  {id: 'farpost', label: 'FarPost'},
                ] as const
              ).map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] ${
                      isActive
                        ? 'bg-[var(--color-ink)] text-[#FCF9F4]'
                        : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-paper-200)]/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Error state if Supabase query failed */}
            {loadError && (
              <div
                role="alert"
                className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-[var(--color-wine)]/30 bg-[var(--color-paper-50)] px-5 py-4 text-sm text-[var(--color-wine)]"
              >
                <span>{loadError}</span>
                <button
                  type="button"
                  onClick={() => void refreshReservations()}
                  className="font-semibold underline underline-offset-4 hover:text-[var(--color-wine-dark)] whitespace-nowrap"
                >
                  Попробовать снова
                </button>
              </div>
            )}

            {/* Loading skeleton on initial fetch */}
            {isLoading && stats.reserved === 0 && !loadError ? (
              <div className="space-y-8" aria-busy="true">
                {visibleSections.map((section) => (
                  <div
                    key={section.id}
                    className="paper-sheet rounded-sm p-6 sm:p-8 animate-pulse"
                  >
                    <div className="h-6 w-40 bg-[var(--color-paper-200)] mb-3" />
                    <div className="h-4 w-72 bg-[var(--color-paper-200)] mb-6" />
                    <div className="space-y-3">
                      <div className="h-12 bg-[var(--color-paper-100)]" />
                      <div className="h-12 bg-[var(--color-paper-100)]" />
                      <div className="h-12 bg-[var(--color-paper-100)]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-10 sm:space-y-12">
                {visibleSections.map((section) => (
                  <WishSection
                    key={section.id}
                    section={section}
                    items={groupedWishes[section.id]}
                    reservedIds={reservedIds}
                    pendingGiftId={pendingGiftId}
                    onReserveClick={(gift) =>
                      setActiveModal({mode: 'reserve', gift})
                    }
                    onCancelClick={(gift) =>
                      setActiveModal({mode: 'cancel', gift})
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Quiet Editorial Scrapbook Footer */}
      <footer className="border-t border-[var(--color-border-warm)] bg-[var(--color-paper-100)]/70 py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Sticker
              src="/assets/stickers/birthday-word.png"
              className="w-28 sm:w-36 -rotate-2"
            />
            <Sticker
              src="/assets/stickers/hearts.png"
              className="hidden sm:block w-18 rotate-3"
            />
            <div className="text-sm text-[var(--color-ink-muted)]">
              <p className="font-medium text-[var(--color-ink)]">
                До встречи на девичнике!
              </p>
              <p className="text-xs mt-0.5">
                Если останутся вопросы — пиши в наш общий чат.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs sm:text-sm text-[var(--color-ink-muted)]">
            <a
              href="#invitation"
              className="hover:text-[var(--color-wine)] transition-colors whitespace-nowrap"
            >
              Приглашение
            </a>
            <a
              href="#roadmap"
              className="hover:text-[var(--color-wine)] transition-colors whitespace-nowrap"
            >
              План вечера
            </a>
            <a
              href="#friends"
              className="hover:text-[var(--color-wine)] transition-colors whitespace-nowrap"
            >
              Знакомимся
            </a>
            <a
              href="#wishlist"
              className="hover:text-[var(--color-wine)] transition-colors whitespace-nowrap"
            >
              Вишлист
            </a>
          </div>
        </div>
      </footer>

      {/* Reservation / Cancellation Modal */}
      <ReservationModal
        modal={activeModal}
        onClose={() => setActiveModal(null)}
        onSubmit={handleModalSubmit}
      />

      {/* Notification Toast */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
