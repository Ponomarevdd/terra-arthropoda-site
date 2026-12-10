import { withBase } from '../utils/paths';

export interface MacroPhoto {
  id: string;
  src: string;
  thumb?: string;
  alt: string;
  orientation: 'land' | 'port';
  objectPosition?: string;
}

export interface LocationCollection {
  slug: string;
  title: string;
  description: string;
  heroImage: string;
  heroAlt: string;
  heroPosition?: string;
  accentBg: string;
  previewPhotos: MacroPhoto[];
  photos: MacroPhoto[];
}

const photoFull = (slug: string): string => withBase(`/images/photos/${slug}.webp`);
const photoThumb = (slug: string): string => withBase(`/images/photos/${slug}-sm.webp`);

function makePhoto(
  id: string,
  slug: string,
  alt: string,
  orientation: 'land' | 'port',
  objectPosition?: string
): MacroPhoto {
  return {
    id,
    src: photoFull(slug),
    thumb: photoThumb(slug),
    alt,
    orientation,
    ...(objectPosition ? { objectPosition } : {}),
  };
}

/**
 * Colorful 3:2 macro photos for the infinite 2D homepage canvas
 * (exact featured shots from the finalized Terra Arthropoda layout + curated colorful frames).
 */
export const HOME_INFINITE_PHOTOS: MacroPhoto[] = [
  makePhoto('home-spider-gold', 'spider-gold', 'Паук на золотом листе', 'land'),
  makePhoto('home-tiger-beetle', 'tiger-beetle', 'Изумрудный жук-скакун крупным планом', 'land'),
  makePhoto('home-weevil-pink', 'weevil-pink', 'Долгоносик на розовом цветке', 'land'),
  makePhoto('home-cetonia-leaf', 'cetonia-leaf', 'Изумрудная бронзовка на листе', 'land'),
  makePhoto('home-weevil-scarlet', 'weevil-scarlet', 'Долгоносик на алом лепестке цветка', 'land'),
  makePhoto('home-bee-yellow', 'bee-yellow', 'Пчела в жёлтых цветах', 'land'),
  makePhoto('home-longhorn-sky', 'longhorn-sky', 'Жук-усач на фоне неба', 'land'),
  makePhoto('home-weevils-green', 'weevils-green', 'Долгоносики на зелёном листе', 'land'),
  makePhoto('home-salticid-leaf', 'salticid-leaf', 'Макропортрет паука-скакунчика', 'land', 'center 44%'),
  makePhoto('home-bee-lilac', 'bee-lilac', 'Пчела на сиреневом цветке', 'land'),
  makePhoto('home-flower-macro', 'flower-macro', 'Макрофотография насекомого на цветке', 'land'),
  makePhoto('home-ladybug', 'ladybug', 'Божья коровка крупным планом', 'land'),
  makePhoto('home-trichius-daisy', 'trichius-daisy', 'Жук-восковик на белой ромашке', 'land'),
  makePhoto('home-ant-larvae', 'ant-larvae', 'Янтарный муравей с личинками', 'land'),
  makePhoto('home-bronze-beetle', 'bronze-beetle', 'Бронзовый жук на зелёном листе', 'land'),
  makePhoto('home-cuckoo-wasp', 'cuckoo-wasp', 'Оса-блестянка на цветке', 'land'),
  makePhoto('home-weevil-blue', 'weevil-blue', 'Долгоносик на голубом фоне', 'land'),
  makePhoto('home-fluffy-beetle', 'fluffy-beetle', 'Пушистый жук крупным планом', 'land'),
  makePhoto('home-click-beetle', 'click-beetle', 'Жук-щелкун на зелёном листе', 'land'),
  makePhoto('home-flower-emerald', 'flower-emerald', 'Макрокадр насекомого среди лепестков', 'land'),
  makePhoto('home-flower-petal', 'flower-petal', 'Насекомое на цветке крупным планом', 'land'),
  makePhoto('home-behavior-pair', 'behavior-pair', 'Поведение насекомых в природе', 'land'),
  makePhoto('home-topview-green', 'topview-green', 'Вид сверху — жук на листе', 'land'),
  makePhoto('home-minimal-sky', 'minimal-sky', 'Минималистичный макропортрет на мягком фоне', 'land'),
];

/**
 * 4 finalized expedition locations (exact order from the latest design spec):
 * 1. Индонезия, Бали
 * 2. Таиланд, Пхукет
 * 3. Россия
 * 4. Казахстан
 */
export const LOCATIONS: LocationCollection[] = [
  {
    slug: 'bali',
    title: 'Индонезия, Бали',
    description:
      'Бронзовки, осы-блестянки и\u00A0пауки-скакунчики влажных лесов Убуда и\u00A0горных склонов.',
    heroImage: photoFull('cetonia-leaf'),
    heroAlt: 'Изумрудная бронзовка на тропическом листе — Индонезия, Бали',
    heroPosition: '54% 40%',
    accentBg: '#142810',
    previewPhotos: [
      makePhoto('bali-p1', 'cuckoo-wasp', 'Оса-блестянка на бутоне', 'land'),
      makePhoto('bali-p2', 'weevil-scarlet', 'Долгоносик на алом лепестке', 'land'),
      makePhoto('bali-p3', 'salticid-leaf', 'Паук-скакунчик на зелёном листе', 'land'),
    ],
    photos: [
      // Column 1: land, port, land, land
      makePhoto('bali-1', 'cetonia-leaf', 'Изумрудная бронзовка на зелёном листе', 'land'),
      makePhoto('bali-2', 'bali-salticid-port', 'Жёлтый паук-скакунчик крупным планом', 'port'),
      makePhoto('bali-3', 'bee-lilac', 'Пчела на сиреневом цветке', 'land'),
      makePhoto('bali-4', 'spider-gold', 'Паук на золотом листе', 'land'),
      // Column 2: port, land, land, land
      makePhoto('bali-5', 'tiger-beetle-port', 'Изумрудный жук-скакун анфас', 'port'),
      makePhoto('bali-6', 'cuckoo-wasp', 'Оса-блестянка с каплями росы', 'land'),
      makePhoto('bali-7', 'salticid-leaf', 'Паук-скакунчик на зелёном листе', 'land'),
      makePhoto('bali-8', 'bee-yellow', 'Пчела в жёлтых цветах', 'land'),
      // Column 3: land, land, port, land
      makePhoto('bali-9', 'weevil-scarlet', 'Долгоносик на алом лепестке', 'land'),
      makePhoto('bali-10', 'longhorn-sky', 'Жук-усач на фоне голубого неба', 'land'),
      makePhoto('bali-11', 'spider-leaf-port', 'Макропортрет паука на зелёном листе', 'port'),
      makePhoto('bali-12', 'trichius-daisy', 'Жук-восковик на белой ромашке', 'land'),
    ],
  },
  {
    slug: 'phuket',
    title: 'Таиланд, Пхукет',
    description:
      'Тропические долгоносики, яркие скакунчики и\u00A0насекомые цветущих джунглей Андаманского побережья.',
    heroImage: photoFull('weevil-scarlet'),
    heroAlt: 'Долгоносик на алом лепестке — Таиланд, Пхукет',
    heroPosition: '50% 45%',
    accentBg: '#1b1d26',
    previewPhotos: [
      makePhoto('phuket-p1', 'ant-larvae', 'Янтарный муравей с личинками', 'land'),
      makePhoto('phuket-p2', 'weevil-pink', 'Долгоносик на розовом цветке', 'land'),
      makePhoto('phuket-p3', 'weevil-blue', 'Долгоносик на голубом фоне', 'land'),
    ],
    photos: [
      makePhoto('phuket-1', 'weevil-scarlet', 'Долгоносик на алом лепестке', 'land'),
      makePhoto('phuket-2', 'phuket-spider-port', 'Макропортрет паука анфас', 'port'),
      makePhoto('phuket-3', 'ant-larvae', 'Янтарный муравей с личинками', 'land'),
      makePhoto('phuket-4', 'weevil-pink', 'Долгоносик на розовом цветке', 'land'),
      makePhoto('phuket-5', 'phuket-tropical-port', 'Портрет тропического насекомого', 'port'),
      makePhoto('phuket-6', 'weevil-blue', 'Долгоносик на голубом фоне', 'land'),
      makePhoto('phuket-7', 'weevils-green', 'Долгоносики на зелёном листе', 'land'),
      makePhoto('phuket-8', 'flower-emerald', 'Насекомое в тропическом цветке', 'land'),
      makePhoto('phuket-9', 'flower-petal', 'Макрокадр среди лепестков', 'land'),
      makePhoto('phuket-10', 'behavior-pair', 'Сцена из жизни насекомых', 'land'),
      makePhoto('phuket-11', 'phuket-insect-port', 'Вертикальный макропортрет насекомого', 'port'),
      makePhoto('phuket-12', 'bronze-beetle', 'Бронзовый жук на листе', 'land'),
    ],
  },
  {
    slug: 'russia',
    title: 'Россия',
    description:
      'Луговые пчёлы, божьи коровки, жуки-усачи и\u00A0лесные пауки Подмосковья и\u00A0Урала.',
    heroImage: photoFull('bee-yellow'),
    heroAlt: 'Пчела в жёлтых цветах — Россия',
    heroPosition: '50% 42%',
    accentBg: '#27200d',
    previewPhotos: [
      makePhoto('russia-p1', 'ladybug', 'Божья коровка крупным планом', 'land'),
      makePhoto('russia-p2', 'trichius-daisy', 'Жук-восковик на белой ромашке', 'land'),
      makePhoto('russia-p3', 'bee-lilac', 'Пчела на сиреневом цветке', 'land'),
    ],
    photos: [
      makePhoto('russia-1', 'bee-yellow', 'Пчела в жёлтых цветах', 'land'),
      makePhoto('russia-2', 'russia-soft-port', 'Портрет насекомого на мягком фоне', 'port'),
      makePhoto('russia-3', 'ladybug', 'Божья коровка крупным планом', 'land'),
      makePhoto('russia-4', 'trichius-daisy', 'Жук-восковик на белой ромашке', 'land'),
      makePhoto('russia-5', 'russia-closeup-port', 'Макропортрет крупным планом', 'port'),
      makePhoto('russia-6', 'bee-lilac', 'Пчела на сиреневом цветке', 'land'),
      makePhoto('russia-7', 'click-beetle', 'Жук-щелкун на зелёном листе', 'land'),
      makePhoto('russia-8', 'fluffy-beetle', 'Пушистый жук крупным планом', 'land'),
      makePhoto('russia-9', 'tiger-beetle', 'Изумрудный жук-скакун крупным планом', 'land'),
      makePhoto('russia-10', 'flower-macro', 'Насекомое на луговом цветке', 'land'),
      makePhoto('russia-11', 'russia-forest-port', 'Вертикальный портрет лесного насекомого', 'port'),
      makePhoto('russia-12', 'topview-green', 'Вид сверху на жука', 'land'),
    ],
  },
  {
    slug: 'kazakhstan',
    title: 'Казахстан',
    description:
      'Степные осы-блестянки, солнечные жуки и\u00A0редкие беспозвоночные горных предгорий.',
    heroImage: photoFull('cuckoo-wasp'),
    heroAlt: 'Оса-блестянка с каплями росы — Казахстан',
    heroPosition: '50% 45%',
    accentBg: '#1c2419',
    previewPhotos: [
      makePhoto('kz-p1', 'spider-gold', 'Паук на золотом листе', 'land'),
      makePhoto('kz-p2', 'longhorn-sky', 'Жук-усач на фоне неба', 'land'),
      makePhoto('kz-p3', 'tiger-beetle', 'Изумрудный жук-скакун', 'land'),
    ],
    photos: [
      makePhoto('kz-1', 'cuckoo-wasp', 'Оса-блестянка с каплями росы', 'land'),
      makePhoto('kz-2', 'kz-steppe-port', 'Портрет степного насекомого', 'port'),
      makePhoto('kz-3', 'spider-gold', 'Паук на золотом листе', 'land'),
      makePhoto('kz-4', 'longhorn-sky', 'Жук-усач на фоне голубого неба', 'land'),
      makePhoto('kz-5', 'kz-foothills-port', 'Вертикальный макропортрет в предгорьях', 'port'),
      makePhoto('kz-6', 'kz-grass', 'Насекомое в степной траве', 'land'),
      makePhoto('kz-7', 'kz-valley', 'Поведение в солнечной долине', 'land'),
      makePhoto('kz-8', 'minimal-sky', 'Минималистичный макрокадр', 'land'),
      makePhoto('kz-9', 'kz-stem', 'Насекомое на тонком стебле', 'land'),
      makePhoto('kz-10', 'kz-silhouette', 'Силуэт и фактура в макро', 'land'),
      makePhoto('kz-11', 'tiger-beetle-port', 'Изумрудный жук-скакун анфас', 'port'),
      makePhoto('kz-12', 'kz-warm', 'Макро на тёплом фоне', 'land'),
    ],
  },
];

export const ABOUT_ACCORDION_PHOTOS: MacroPhoto[] = [
  makePhoto('about-1', 'about-grasshopper', 'Макропортрет кузнечика на синем фоне', 'land'),
  makePhoto('about-2', 'cuckoo-wasp', 'Оса-блестянка с каплями росы', 'land'),
  makePhoto('about-3', 'weevil-scarlet', 'Долгоносик на алом лепестке', 'land'),
  makePhoto('about-4', 'salticid-leaf', 'Паук-скакунчик на зелёном листе', 'land'),
];
