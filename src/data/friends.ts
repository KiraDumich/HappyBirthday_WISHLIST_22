export interface FriendProfile {
  id: string;
  name: string;
  description: string;
  photo: string;
}

/**
 * Карточки подруг для раздела «Знакомимся заранее».
 */
export const FRIENDS: FriendProfile[] = [
  {
    id: 'friend-1',
    name: 'Диана',
    description:
      'Для меня просто Диша. Учится со мной в ДВФУ, обожает матанализ и верстает сайты с такой же лёгкостью, с какой собирает комплименты.',
    photo: '/assets/friends/friend-1.png',
  },
  {
    id: 'friend-2',
    name: 'Люба',
    description:
      'Или просто Любаша — учится со мной в ДВФУ. Обожает копаться в тачках, а от темы её диплома у вас гарантированно закипит мозг.',
    photo: '/assets/friends/friend-2.png',
  },
  {
    id: 'friend-3',
    name: 'Алина',
    description:
      'Нормального общего фото у нас пока нет, но на вечеринке мы это точно исправим! Невероятно весёлый, светлый и трудолюбивый человечек.',
    photo: '/assets/friends/friend-3.png',
  },
  {
    id: 'friend-4',
    name: 'Юля',
    description:
      'Мы знакомы буквально с ясель: прошли вместе садик, школу, а теперь и институт. Если Юли нет на парах — ищите её в зале.',
    photo: '/assets/friends/friend-4.png',
  },
  {
    id: 'friend-5',
    name: 'София',
    description:
      'Или просто Софа. У неё безумно крутая работа и не менее впечатляющие мышцы — осторожно, вполне возможно, ваш вес для неё рабочий.',
    photo: '/assets/friends/friend-5.png',
  },
];
