import {useCallback, useRef, useState, type TouchEvent} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {FRIENDS, type FriendProfile} from '../data/friends';
import {assetUrl} from '../lib/assets';
import {Sticker} from './Stickers';

export function FriendsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedFriend, setSelectedFriend] = useState<FriendProfile | null>(
    null,
  );
  const touchStartXRef = useRef<number | null>(null);

  const total = FRIENDS.length;
  const current = FRIENDS[activeIndex];

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleTouchStart = (e: TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(delta) >= 42) {
      if (delta < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  return (
    <section id="friends" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Editorial Heading */}
        <div className="relative flex flex-col items-center text-center mb-10 sm:mb-12">
          <p className="text-xs font-medium text-[var(--color-wine)] mb-2">
            03. Знакомимся заранее
          </p>
          <div className="relative inline-flex items-center gap-4">
            <h2 className="heading-wine-glow font-display text-3xl sm:text-5xl text-[var(--color-ink)] leading-tight">
              Знакомимся заранее
            </h2>
            <Sticker
              src="/assets/stickers/hearts.png"
              className="hidden sm:block w-18 md:w-22 rotate-6 shrink-0"
            />
          </div>
          <p className="mt-2.5 max-w-md text-sm text-[var(--color-ink-muted)] leading-relaxed">
            Листай карточки, чтобы уже заранее познакомиться со всей нашей
            компанией.
          </p>
        </div>

        {/* Centered Single-Card Swipeable Carousel */}
        <div className="relative mx-auto max-w-xl flex flex-col items-center">
          <div className="w-full flex items-center justify-center gap-3 sm:gap-5">
            {/* Desktop Left Arrow */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Предыдущая карточка"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[var(--color-border-warm)] bg-[var(--color-paper-50)] text-[var(--color-ink)] transition-colors duration-150 hover:border-[var(--color-wine)] hover:text-[var(--color-wine)] shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Active Friend Card */}
            <article
              key={current.id}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="paper-sheet card-wine-hover group relative w-full max-w-md rounded-sm p-5 sm:p-7 text-center select-none"
            >
              <button
                type="button"
                onClick={() => setSelectedFriend(current)}
                aria-label={`Открыть фото: ${current.name}`}
                className="relative flex items-center justify-center w-full h-72 sm:h-80 mb-5 bg-[var(--color-paper-100)]/60 border border-[var(--color-border-warm)]/70 p-3"
              >
                <img
                  src={assetUrl(current.photo)}
                  alt={current.name}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain sticker-shadow transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </button>

              <h3 className="font-display text-2xl sm:text-3xl text-[var(--color-ink)] leading-snug">
                {current.name}
              </h3>

              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                {current.description}
              </p>
            </article>

            {/* Desktop Right Arrow */}
            <button
              type="button"
              onClick={goNext}
              aria-label="Следующая карточка"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[var(--color-border-warm)] bg-[var(--color-paper-50)] text-[var(--color-ink)] transition-colors duration-150 hover:border-[var(--color-wine)] hover:text-[var(--color-wine)] shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Controls & Counter Row (comfortable on mobile & desktop) */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Предыдущая карточка"
              className="sm:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-sm border border-[var(--color-border-warm)] bg-[var(--color-paper-50)] text-[var(--color-ink)] active:border-[var(--color-wine)] active:text-[var(--color-wine)]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Выбор карточки">
              {FRIENDS.map((friend, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={friend.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={friend.name}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      isActive
                        ? 'w-7 bg-[var(--color-wine)]'
                        : 'w-2 bg-[var(--color-border-warm)] hover:bg-[var(--color-wine)]/45'
                    }`}
                  />
                );
              })}
            </div>

            <span className="font-mono-tabular text-xs text-[var(--color-ink-muted)] ml-1">
              0{activeIndex + 1} / 0{total}
            </span>

            <button
              type="button"
              onClick={goNext}
              aria-label="Следующая карточка"
              className="sm:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-sm border border-[var(--color-border-warm)] bg-[var(--color-paper-50)] text-[var(--color-ink)] active:border-[var(--color-wine)] active:text-[var(--color-wine)]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox preview for friend photo */}
      {selectedFriend && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedFriend.name}
          onClick={() => setSelectedFriend(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full bg-[var(--color-paper-50)] p-5 sm:p-6 rounded-sm shadow-2xl border border-[var(--color-border-warm)]"
          >
            <button
              type="button"
              onClick={() => setSelectedFriend(null)}
              aria-label="Закрыть просмотр"
              className="absolute -top-11 right-0 inline-flex items-center gap-1.5 text-sm font-medium text-white/90 hover:text-white min-h-[40px] px-2"
            >
              <span>Закрыть</span>
              <X className="w-5 h-5" />
            </button>

            <div className="flex justify-center mb-4">
              <img
                src={assetUrl(selectedFriend.photo)}
                alt={selectedFriend.name}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-auto object-contain sticker-shadow"
              />
            </div>

            <div className="text-center">
              <h3 className="font-display text-2xl text-[var(--color-ink)]">
                {selectedFriend.name}
              </h3>
              <p className="text-sm text-[var(--color-ink-muted)] mt-1.5 leading-relaxed">
                {selectedFriend.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
