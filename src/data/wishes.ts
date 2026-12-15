export type WishCategory = 'certificates' | 'wb' | 'ozon';

export interface WishItem {
  id: string;
  category: WishCategory;
  title: string;
  note?: string;
  url?: string;
  isPriority?: boolean;
}

export interface WishSectionMeta {
  id: WishCategory;
  number: string;
  title: string;
  subtitle: string;
}

export const WISH_SECTIONS: WishSectionMeta[] = [
  {
    id: 'certificates',
    number: '01',
    title: 'Сертификаты',
    subtitle: 'Беспроигрышный вариант — можно электронный или в красивом конверте',
  },
  {
    id: 'wb',
    number: '02',
    title: 'Wildberries',
    subtitle: 'Ссылки и заметки по цвету/размеру, чтобы точно попасть в точку',
  },
  {
    id: 'ozon',
    number: '03',
    title: 'OZON',
    subtitle: 'Красивые мелочи для дома, ухода и настроения',
  },
];

/**
 * Каталог подарков ко дню рождения.
 * ID начинаются с префикса 'bday-', чтобы не пересекаться с новогодними бронями
 * в общей таблице public.reservations в Supabase.
 *
 * Чтобы отредактировать список, просто замените названия, заметки и ссылки ниже.
 */
export const WISHES: WishItem[] = [
  // ── 01. СЕРТИФИКАТЫ ─────────────────────────────────────────
  {
    id: 'bday-cert-1',
    category: 'certificates',
    title: 'Подарочный сертификат в Золотое Яблоко',
    note: 'Любой номинал — косметики и парфюма много не бывает',
    url: 'https://goldapple.ru/giftcards',
    isPriority: true,
  },
  {
    id: 'bday-cert-2',
    category: 'certificates',
    title: 'Сертификат в SPA или на расслабляющий массаж',
    note: 'Для полного перезагруза после вечеринки',
    isPriority: true,
  },
  {
    id: 'bday-cert-3',
    category: 'certificates',
    title: 'Сертификат на гончарный или парфюмерный мастер-класс',
    note: 'Хочу попробовать сделать что-то красивое своими руками',
  },
  {
    id: 'bday-cert-4',
    category: 'certificates',
    title: 'Сертификат в Lime / Zarina / Befree',
    note: 'Обновить гардероб к новому сезону',
    url: 'https://limestore.com',
  },
  {
    id: 'bday-cert-5',
    category: 'certificates',
    title: 'Сертификат в любимую кофейню или на бранч',
    note: 'Идеально для уютного утра выходного дня',
  },

  // ── 02. WILDBERRIES ─────────────────────────────────────────
  {
    id: 'bday-wb-1',
    category: 'wb',
    title: 'Шёлковая наволочка и маска для сна',
    note: 'Цвет: бордовый, молочный или шампань · 50×70 см',
    url: 'https://www.wildberries.ru',
    isPriority: true,
  },
  {
    id: 'bday-wb-2',
    category: 'wb',
    title: 'Очки солнцезащитные узкие cat-eye',
    note: 'Чёрные или тёмно-вишнёвые в винтажном стиле',
    url: 'https://www.wildberries.ru',
  },
  {
    id: 'bday-wb-3',
    category: 'wb',
    title: 'Набор бокалов для мартини / коктейлей',
    note: 'Тонкое стекло, 2 или 4 штуки — для домашних вечеров',
    url: 'https://www.wildberries.ru',
  },
  {
    id: 'bday-wb-4',
    category: 'wb',
    title: 'Стайлер / плойка для объёмных локонов',
    note: 'Диаметр 32 мм, с термозащитным покрытием',
    url: 'https://www.wildberries.ru',
    isPriority: true,
  },
  {
    id: 'bday-wb-5',
    category: 'wb',
    title: 'Атласная пижама с перьями или кантом',
    note: 'Размер S/M · оттенок вишня или слоновая кость',
    url: 'https://www.wildberries.ru',
  },

  // ── 03. OZON ────────────────────────────────────────────────
  {
    id: 'bday-ozon-1',
    category: 'ozon',
    title: 'Ароматическая свеча с нотами вишни, ванили и табака',
    note: 'Соевый воск, деревянный фитиль',
    url: 'https://www.ozon.ru',
    isPriority: true,
  },
  {
    id: 'bday-ozon-2',
    category: 'ozon',
    title: 'Плёночная фотокамера-мыльница + катушка 35 мм',
    note: 'Для атмосферных кадров со вспышкой на память',
    url: 'https://www.ozon.ru',
    isPriority: true,
  },
  {
    id: 'bday-ozon-3',
    category: 'ozon',
    title: 'Настольное зеркало с мягкой подсветкой',
    note: 'Серебристая или хромированная рама',
    url: 'https://www.ozon.ru',
  },
  {
    id: 'bday-ozon-4',
    category: 'ozon',
    title: 'Бьюти-косметичка стёганая для путешествий',
    note: 'Вместительная, в оттенке бордо или чёрный лак',
    url: 'https://www.ozon.ru',
  },
  {
    id: 'bday-ozon-5',
    category: 'ozon',
    title: 'Книга-альбом о моде или фотографии',
    note: 'В твёрдом переплёте для журнального столика',
    url: 'https://www.ozon.ru',
  },
];
