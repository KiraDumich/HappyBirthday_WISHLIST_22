export type WishCategory = 'certificates' | 'marketplaces' | 'farpost';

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
    id: 'marketplaces',
    number: '02',
    title: 'Wildberries / OZON',
    subtitle: 'Ссылки и заметки по цвету и деталям, чтобы точно попасть в точку',
  },
  {
    id: 'farpost',
    number: '03',
    title: 'FarPost',
    subtitle: 'Хромовые авто-аксессуары для моей Toyota C-HR во Владивостоке',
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
    title: 'Сертификат в Золотое Яблоко',
    note: 'Любой номинал — косметики и парфюма много не бывает',
    url: 'https://goldapple.ru/giftcards',
  },
  {
    id: 'bday-cert-2',
    category: 'certificates',
    title: 'Сертификат в Kuchenland',
    note: 'Для уюта и красивых мелочей для дома',
    url: 'https://www.kuchenland.ru/podarochnye-karty/',
  },
  {
    id: 'bday-cert-3',
    category: 'certificates',
    title: 'Сертификат в Magnifique Parfums',
    note: 'Аромат, который будет напоминать об этом дне',
    url: 'https://www.instagram.com/magnifique_parfums/',
  },

  // ── 02. WILDBERRIES / OZON ──────────────────────────────────
  {
    id: 'bday-wb-1',
    category: 'marketplaces',
    title: 'Сумка',
    note: 'Wildberries',
    url: 'https://www.wildberries.ru/catalog/1435184728/detail.aspx?size=2144932383',
  },
  {
    id: 'bday-wb-2',
    category: 'marketplaces',
    title: 'Серьги каффы',
    note: 'Wildberries',
    url: 'https://www.wildberries.ru/catalog/931411706/detail.aspx?size=1405151393',
  },
  {
    id: 'bday-wb-3',
    category: 'marketplaces',
    title: 'Серьги каффы',
    note: 'Wildberries',
    url: 'https://www.wildberries.ru/catalog/926466434/detail.aspx?size=1398935713',
  },
  {
    id: 'bday-ozon-1',
    category: 'marketplaces',
    title: 'Чипси',
    note: 'OZON',
    url: 'https://ozon.ru/t/jwsNFq8',
  },
  {
    id: 'bday-ozon-2',
    category: 'marketplaces',
    title: 'Подушка анатомическая',
    note: 'OZON',
    url: 'https://ozon.ru/t/MCQ3sXo',
  },

  // ── 03. FARPOST ─────────────────────────────────────────────
  {
    id: 'bday-farpost-1',
    category: 'farpost',
    title: 'Аксессуар на бензобак',
    note: 'Накладка на лючок бензобака для Toyota C-HR',
    url: 'https://www.farpost.ru/vladivostok/auto/gt/nakladka-na-ljuchok-kryshku-benzobaka-toyota-c-hr-133105443.html',
    isPriority: true,
  },
  {
    id: 'bday-farpost-2',
    category: 'farpost',
    title: 'Аксессуар на глушитель (хромовый)',
    note: 'Декоративная насадка-сердечки на глушитель, хром',
    url: 'https://www.farpost.ru/vladivostok/auto/gt/nakladka-dekorativnaja-na-glushitel-serdechki-132049001.html',
    isPriority: true,
  },
  {
    id: 'bday-farpost-3',
    category: 'farpost',
    title: 'Аксессуары на зеркала',
    note: 'Хромированные накладки на зеркала для Toyota C-HR',
    url: 'https://www.farpost.ru/vladivostok/auto/gt/nakladki-na-zerkala-hrom-c-hr-2016-2022-82577743.html',
    isPriority: true,
  },
];
