export interface MacroPhoto {
  id: string;
  src: string;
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

/**
 * Colorful 3:2 macro photos for the infinite 2D homepage canvas
 * (exact featured shots from the finalized Terra Arthropoda layout + curated colorful frames).
 */
export const HOME_INFINITE_PHOTOS: MacroPhoto[] = [
  {
    id: 'home-spider-gold',
    src: 'https://doop.design/a/LxAoeHJtdR.jpg',
    alt: 'Паук на золотом листе',
    orientation: 'land',
  },
  {
    id: 'home-tiger-beetle',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdkhsrdVmCu6M/tFf_OXTAlOQ-e3HyVNYYZYIzWFlNRvGi/qxLwEDoSDL9HY8RnhY9ufA.jpg',
    alt: 'Изумрудный жук-скакун крупным планом',
    orientation: 'land',
  },
  {
    id: 'home-weevil-pink',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdmmHT4tJib3z/R7s4zU8O7qpCw5SQ4PDY4hTANdwQcj3t/2S-anuawUMi-g8M7ZJflWg.jpg',
    alt: 'Долгоносик на розовом цветке',
    orientation: 'land',
  },
  {
    id: 'home-cetonia-leaf',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdt0HkWLb_uMT/6rdU1S9M2zLIYO9j5RA205OU89_C6yBA/NR3no_vWCCXDdpEjF72HXQ.jpg',
    alt: 'Изумрудная бронзовка на листе',
    orientation: 'land',
  },
  {
    id: 'home-weevil-scarlet',
    src: 'https://doop.design/a/z3Y5oSgukE.jpg',
    alt: 'Долгоносик на алом лепестке цветка',
    orientation: 'land',
  },
  {
    id: 'home-bee-yellow',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdu3XZDgQtCfV/sDe796AkBxCupZavvLaN-x1Ohvr7rkUm/Z1WZVVYDxQch5DJOos5hbw.jpg',
    alt: 'Пчела в жёлтых цветах',
    orientation: 'land',
  },
  {
    id: 'home-longhorn-sky',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdiHijlNahu2T/sZNGd79zunnDY699FXn-9n2k4uMCnXs2/I4x5eeRGa0W9V0Ku3bjEkg.jpg',
    alt: 'Жук-усач на фоне неба',
    orientation: 'land',
  },
  {
    id: 'home-weevils-green',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdgRQrlpYixNo/vcE-ZlfdGHMq_YaT7UpdriN8B4iQ7Jyl/jVcyUc9Xergp_TOLrZQdNA.jpg',
    alt: 'Долгоносики на зелёном листе',
    orientation: 'land',
  },
  {
    id: 'home-salticid-leaf',
    src: 'https://doop.design/a/S4-LTQr2O_.jpg',
    alt: 'Макропортрет паука-скакунчика',
    orientation: 'land',
    objectPosition: 'center 44%',
  },
  {
    id: 'home-bee-lilac',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdi9Vi7KVj0K2/jMRjiIz5wJ9pgqifCZyxAKzRFLFqlTmv/3xo1x-4GGfjFGaC7bMK_ow.jpg',
    alt: 'Пчела на сиреневом цветке',
    orientation: 'land',
  },
  {
    id: 'home-flower-macro',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdtg-etgW-vl4/IAAScmk3Cw1TdTBiN1a9oqX2EMzuTLsQ/aZotGKrGQG_VnH4sRAe3mw.jpg',
    alt: 'Макрофотография насекомого на цветке',
    orientation: 'land',
  },
  {
    id: 'home-ladybug',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrduSIZ5PGz70k/H3TiuWdxdLwrtJG94U5eRZWweErC053X/JvNMwKCHeyp-ONT4TsyStw.jpg',
    alt: 'Божья коровка крупным планом',
    orientation: 'land',
  },
  {
    id: 'home-trichius-daisy',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdmwmSJzKDhrc/n-kL7WIzUCiiWk0w682uEFGg_Szawixy/W--dcnSyPwQa8pJOg36uLA.jpg',
    alt: 'Жук-восковик на белой ромашке',
    orientation: 'land',
  },
  {
    id: 'home-ant-larvae',
    src: 'https://doop.design/a/vwsfjT7AN6.jpg',
    alt: 'Янтарный муравей с личинками',
    orientation: 'land',
  },
  {
    id: 'home-bronze-beetle',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdtmUtnjuruVE/xJHZi6PqoeS9WltEP-M9TgcYdhviZlbY/YWkD1JbUs-pOoBcLMS020A.jpg',
    alt: 'Бронзовый жук на зелёном листе',
    orientation: 'land',
  },
  {
    id: 'home-cuckoo-wasp',
    src: 'https://doop.design/a/2841gCcX4A.jpg',
    alt: 'Оса-блестянка на цветке',
    orientation: 'land',
  },
  {
    id: 'home-weevil-blue',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdgXycsApdS7s/3KgX-Z-wrtasn6-5jgt4gF5BemnXZfPb/uTIKWPC99hpUNzjlVACnYA.jpg',
    alt: 'Долгоносик на голубом фоне',
    orientation: 'land',
  },
  {
    id: 'home-fluffy-beetle',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdt34k9SOvT76/X6xcAx9tdlarH1h_sGK6rX6XtHIiphvx/hgpos251u_IsBqOtz5nrDA.jpg',
    alt: 'Пушистый жук крупным планом',
    orientation: 'land',
  },
  {
    id: 'home-click-beetle',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrduGFyHWlWJ_w/DxVYmSnTe0ykBxW4tmxc7JBG7eE35Uu7/ZuM2FURCBKK930V-SahGKA.jpg',
    alt: 'Жук-щелкун на зелёном листе',
    orientation: 'land',
  },
  {
    id: 'home-flower-emerald',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdlHt4Nk1YsOt/_Csgr8N8kdK7y5NA2O41fYnzDYxi13BK/ww9OAy36dJzoEzz-EgvrSg.jpg',
    alt: 'Макрокадр насекомого среди лепестков',
    orientation: 'land',
  },
  {
    id: 'home-flower-petal',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdoXch7zlF1fW/gRCSk6LOjHq8ETWqBNysAk2C9nFxtibD/XK2qoCD5vAFrzkTReBAxSA.jpg',
    alt: 'Насекомое на цветке крупным планом',
    orientation: 'land',
  },
  {
    id: 'home-behavior-pair',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdrDqCXTsbHpT/YU5VosGKcnNoOtx74_6J_7OMSq4yzprq/88Ut2Q8nSzLv-dp_bXb5Cw.jpg',
    alt: 'Поведение насекомых в природе',
    orientation: 'land',
  },
  {
    id: 'home-topview-green',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdvVfcchh7WY6/y3c5vz7pjX7rA5uTT2KSEy0UhENsFzX9/XRR4w5MAICh4nm50F3RQLA.jpg',
    alt: 'Вид сверху — жук на листе',
    orientation: 'land',
  },
  {
    id: 'home-minimal-sky',
    src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdiemvW8HkVdy/YzA_vGZtL2jaUvdpy3UMYCqlO7L6zDSS/jXQAuqHoAkHKq1DJ9SBcSw.jpg',
    alt: 'Минималистичный макропортрет на мягком фоне',
    orientation: 'land',
  },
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
    heroImage:
      'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdt0HkWLb_uMT/6rdU1S9M2zLIYO9j5RA205OU89_C6yBA/NR3no_vWCCXDdpEjF72HXQ.jpg',
    heroAlt: 'Изумрудная бронзовка на тропическом листе — Индонезия, Бали',
    heroPosition: '54% 40%',
    accentBg: '#142810',
    previewPhotos: [
      {
        id: 'bali-p1',
        src: 'https://doop.design/a/2841gCcX4A.jpg',
        alt: 'Оса-блестянка на бутоне',
        orientation: 'land',
      },
      {
        id: 'bali-p2',
        src: 'https://doop.design/a/z3Y5oSgukE.jpg',
        alt: 'Долгоносик на алом лепестке',
        orientation: 'land',
      },
      {
        id: 'bali-p3',
        src: 'https://doop.design/a/S4-LTQr2O_.jpg',
        alt: 'Паук-скакунчик на зелёном листе',
        orientation: 'land',
      },
    ],
    photos: [
      {
        id: 'bali-1',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdt0HkWLb_uMT/6rdU1S9M2zLIYO9j5RA205OU89_C6yBA/NR3no_vWCCXDdpEjF72HXQ.jpg',
        alt: 'Изумрудная бронзовка на зелёном листе',
        orientation: 'land',
      },
      {
        id: 'bali-2',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYSopDF7zkmTY/WZ0alsqm43-yFFOJVKcjqK51HjRSra7U/yVeyjwWk6uG2AVSUJYnH1BZUXMtR_lzI/XggXx2abGBrHEzqJNSfkixIbogbSnCeC/TbnPutcwx8hgS2FlNGLp6A.jpg',
        alt: 'Жёлтый паук-скакунчик крупным планом',
        orientation: 'port',
      },
      {
        id: 'bali-3',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdi9Vi7KVj0K2/jMRjiIz5wJ9pgqifCZyxAKzRFLFqlTmv/3xo1x-4GGfjFGaC7bMK_ow.jpg',
        alt: 'Пчела на сиреневом цветке',
        orientation: 'land',
      },
      {
        id: 'bali-4',
        src: 'https://doop.design/a/LxAoeHJtdR.jpg',
        alt: 'Паук на золотом листе',
        orientation: 'land',
      },
      {
        id: 'bali-5',
        src: 'https://doop.design/a/UBQLb4uzWv.jpg',
        alt: 'Изумрудный жук-скакун анфас',
        orientation: 'port',
      },
      {
        id: 'bali-6',
        src: 'https://doop.design/a/2841gCcX4A.jpg',
        alt: 'Оса-блестянка с каплями росы',
        orientation: 'land',
      },
      {
        id: 'bali-7',
        src: 'https://doop.design/a/S4-LTQr2O_.jpg',
        alt: 'Паук-скакунчик на зелёном листе',
        orientation: 'land',
      },
      {
        id: 'bali-8',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdu3XZDgQtCfV/sDe796AkBxCupZavvLaN-x1Ohvr7rkUm/Z1WZVVYDxQch5DJOos5hbw.jpg',
        alt: 'Пчела в жёлтых цветах',
        orientation: 'land',
      },
      {
        id: 'bali-9',
        src: 'https://doop.design/a/z3Y5oSgukE.jpg',
        alt: 'Долгоносик на алом лепестке',
        orientation: 'land',
      },
      {
        id: 'bali-10',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdiHijlNahu2T/sZNGd79zunnDY699FXn-9n2k4uMCnXs2/I4x5eeRGa0W9V0Ku3bjEkg.jpg',
        alt: 'Жук-усач на фоне голубого неба',
        orientation: 'land',
      },
      {
        id: 'bali-11',
        src: 'https://doop.design/a/RofPVrk2MA.jpg',
        alt: 'Макропортрет паука на зелёном листе',
        orientation: 'port',
      },
      {
        id: 'bali-12',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdmwmSJzKDhrc/n-kL7WIzUCiiWk0w682uEFGg_Szawixy/W--dcnSyPwQa8pJOg36uLA.jpg',
        alt: 'Жук-восковик на белой ромашке',
        orientation: 'land',
      },
    ],
  },
  {
    slug: 'phuket',
    title: 'Таиланд, Пхукет',
    description:
      'Тропические долгоносики, яркие скакунчики и\u00A0насекомые цветущих джунглей Андаманского побережья.',
    heroImage: 'https://doop.design/a/z3Y5oSgukE.jpg',
    heroAlt: 'Долгоносик на алом лепестке — Таиланд, Пхукет',
    heroPosition: '50% 45%',
    accentBg: '#1b1d26',
    previewPhotos: [
      {
        id: 'phuket-p1',
        src: 'https://doop.design/a/vwsfjT7AN6.jpg',
        alt: 'Янтарный муравей с личинками',
        orientation: 'land',
      },
      {
        id: 'phuket-p2',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdmmHT4tJib3z/R7s4zU8O7qpCw5SQ4PDY4hTANdwQcj3t/2S-anuawUMi-g8M7ZJflWg.jpg',
        alt: 'Долгоносик на розовом цветке',
        orientation: 'land',
      },
      {
        id: 'phuket-p3',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdgXycsApdS7s/3KgX-Z-wrtasn6-5jgt4gF5BemnXZfPb/uTIKWPC99hpUNzjlVACnYA.jpg',
        alt: 'Долгоносик на голубом фоне',
        orientation: 'land',
      },
    ],
    photos: [
      {
        id: 'phuket-1',
        src: 'https://doop.design/a/z3Y5oSgukE.jpg',
        alt: 'Долгоносик на алом лепестке',
        orientation: 'land',
      },
      {
        id: 'phuket-2',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYSopDF7zkmTY/WZ0alsqm43-yFFOJVKcjqK51HjRSra7U/yVeyjwWk6uG2AVSUJYnH1AZIa91Fg5Lu/A8cPuPIi1K7kGhitx3dy363fUQGxywQe/scZndMqPKuiBKWAcIF2PSQ.jpg',
        alt: 'Макропортрет паука анфас',
        orientation: 'port',
      },
      {
        id: 'phuket-3',
        src: 'https://doop.design/a/vwsfjT7AN6.jpg',
        alt: 'Янтарный муравей с личинками',
        orientation: 'land',
      },
      {
        id: 'phuket-4',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdmmHT4tJib3z/R7s4zU8O7qpCw5SQ4PDY4hTANdwQcj3t/2S-anuawUMi-g8M7ZJflWg.jpg',
        alt: 'Долгоносик на розовом цветке',
        orientation: 'land',
      },
      {
        id: 'phuket-5',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYSopDF7zkmTY/WZ0alsqm43-yFFOJVKcjqK51HjRSra7U/yVeyjwWk6uG2AVSUJYnH1IvceZVhBVIU/PmaXZ4HUjNeP50N00wVQGxdjBxzSplUB/ZiHyyyaxay4P9plnloZ5bg.jpg',
        alt: 'Портрет тропического насекомого',
        orientation: 'port',
      },
      {
        id: 'phuket-6',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdgXycsApdS7s/3KgX-Z-wrtasn6-5jgt4gF5BemnXZfPb/uTIKWPC99hpUNzjlVACnYA.jpg',
        alt: 'Долгоносик на голубом фоне',
        orientation: 'land',
      },
      {
        id: 'phuket-7',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdgRQrlpYixNo/vcE-ZlfdGHMq_YaT7UpdriN8B4iQ7Jyl/jVcyUc9Xergp_TOLrZQdNA.jpg',
        alt: 'Долгоносики на зелёном листе',
        orientation: 'land',
      },
      {
        id: 'phuket-8',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdlHt4Nk1YsOt/_Csgr8N8kdK7y5NA2O41fYnzDYxi13BK/ww9OAy36dJzoEzz-EgvrSg.jpg',
        alt: 'Насекомое в тропическом цветке',
        orientation: 'land',
      },
      {
        id: 'phuket-9',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdoXch7zlF1fW/gRCSk6LOjHq8ETWqBNysAk2C9nFxtibD/XK2qoCD5vAFrzkTReBAxSA.jpg',
        alt: 'Макрокадр среди лепестков',
        orientation: 'land',
      },
      {
        id: 'phuket-10',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdrDqCXTsbHpT/YU5VosGKcnNoOtx74_6J_7OMSq4yzprq/88Ut2Q8nSzLv-dp_bXb5Cw.jpg',
        alt: 'Сцена из жизни насекомых',
        orientation: 'land',
      },
      {
        id: 'phuket-11',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYSopDF7zkmTY/WZ0alsqm43-yFFOJVKcjqK51HjRSra7U/yVeyjwWk6uG2AVSUJYnH1Prdj_9urF32/skDAUS45osyPGsetDYijw8CnlnH9Tcd0/xnvSdSFFSOA0xgOdqnPP4Q.jpg',
        alt: 'Вертикальный макропортрет насекомого',
        orientation: 'port',
      },
      {
        id: 'phuket-12',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdtmUtnjuruVE/xJHZi6PqoeS9WltEP-M9TgcYdhviZlbY/YWkD1JbUs-pOoBcLMS020A.jpg',
        alt: 'Бронзовый жук на листе',
        orientation: 'land',
      },
    ],
  },
  {
    slug: 'russia',
    title: 'Россия',
    description:
      'Луговые пчёлы, божьи коровки, жуки-усачи и\u00A0лесные пауки Подмосковья и\u00A0Урала.',
    heroImage:
      'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdu3XZDgQtCfV/sDe796AkBxCupZavvLaN-x1Ohvr7rkUm/Z1WZVVYDxQch5DJOos5hbw.jpg',
    heroAlt: 'Пчела в жёлтых цветах — Россия',
    heroPosition: '50% 42%',
    accentBg: '#27200d',
    previewPhotos: [
      {
        id: 'russia-p1',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrduSIZ5PGz70k/H3TiuWdxdLwrtJG94U5eRZWweErC053X/JvNMwKCHeyp-ONT4TsyStw.jpg',
        alt: 'Божья коровка крупным планом',
        orientation: 'land',
      },
      {
        id: 'russia-p2',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdmwmSJzKDhrc/n-kL7WIzUCiiWk0w682uEFGg_Szawixy/W--dcnSyPwQa8pJOg36uLA.jpg',
        alt: 'Жук-восковик на белой ромашке',
        orientation: 'land',
      },
      {
        id: 'russia-p3',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdi9Vi7KVj0K2/jMRjiIz5wJ9pgqifCZyxAKzRFLFqlTmv/3xo1x-4GGfjFGaC7bMK_ow.jpg',
        alt: 'Пчела на сиреневом цветке',
        orientation: 'land',
      },
    ],
    photos: [
      {
        id: 'russia-1',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdu3XZDgQtCfV/sDe796AkBxCupZavvLaN-x1Ohvr7rkUm/Z1WZVVYDxQch5DJOos5hbw.jpg',
        alt: 'Пчела в жёлтых цветах',
        orientation: 'land',
      },
      {
        id: 'russia-2',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYSopDF7zkmTY/WZ0alsqm43-yFFOJVKcjqK51HjRSra7U/yVeyjwWk6uG2AVSUJYnH1AMcmGYwgqtH/g5k2Y3aWSqc0iC9nyL0WN36kbfwzW2Va/sdEq0gFndGdejySM4lm4bA.jpg',
        alt: 'Портрет насекомого на мягком фоне',
        orientation: 'port',
      },
      {
        id: 'russia-3',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrduSIZ5PGz70k/H3TiuWdxdLwrtJG94U5eRZWweErC053X/JvNMwKCHeyp-ONT4TsyStw.jpg',
        alt: 'Божья коровка крупным планом',
        orientation: 'land',
      },
      {
        id: 'russia-4',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdmwmSJzKDhrc/n-kL7WIzUCiiWk0w682uEFGg_Szawixy/W--dcnSyPwQa8pJOg36uLA.jpg',
        alt: 'Жук-восковик на белой ромашке',
        orientation: 'land',
      },
      {
        id: 'russia-5',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYSopDF7zkmTY/WZ0alsqm43-yFFOJVKcjqK51HjRSra7U/yVeyjwWk6uG2AVSUJYnH1BzBfN_qJh3r/-wRWmGd16GEQm47j7t3_qs_pUrlXyiDP/ZCb-i-fJ4EinHwL0IC-tNA.jpg',
        alt: 'Макропортрет крупным планом',
        orientation: 'port',
      },
      {
        id: 'russia-6',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdi9Vi7KVj0K2/jMRjiIz5wJ9pgqifCZyxAKzRFLFqlTmv/3xo1x-4GGfjFGaC7bMK_ow.jpg',
        alt: 'Пчела на сиреневом цветке',
        orientation: 'land',
      },
      {
        id: 'russia-7',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrduGFyHWlWJ_w/DxVYmSnTe0ykBxW4tmxc7JBG7eE35Uu7/ZuM2FURCBKK930V-SahGKA.jpg',
        alt: 'Жук-щелкун на зелёном листе',
        orientation: 'land',
      },
      {
        id: 'russia-8',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdt34k9SOvT76/X6xcAx9tdlarH1h_sGK6rX6XtHIiphvx/hgpos251u_IsBqOtz5nrDA.jpg',
        alt: 'Пушистый жук крупным планом',
        orientation: 'land',
      },
      {
        id: 'russia-9',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdkhsrdVmCu6M/tFf_OXTAlOQ-e3HyVNYYZYIzWFlNRvGi/qxLwEDoSDL9HY8RnhY9ufA.jpg',
        alt: 'Изумрудный жук-скакун крупным планом',
        orientation: 'land',
      },
      {
        id: 'russia-10',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdtg-etgW-vl4/IAAScmk3Cw1TdTBiN1a9oqX2EMzuTLsQ/aZotGKrGQG_VnH4sRAe3mw.jpg',
        alt: 'Насекомое на луговом цветке',
        orientation: 'land',
      },
      {
        id: 'russia-11',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYSopDF7zkmTY/WZ0alsqm43-yFFOJVKcjqK51HjRSra7U/yVeyjwWk6uG2AVSUJYnH1FPW-pW8pIz4/9nMtSmRMIVN0xzBJ07bZEtMDz_cdh0WX/mpLkqZGk6cV2PAQUNIkSng.jpg',
        alt: 'Вертикальный портрет лесного насекомого',
        orientation: 'port',
      },
      {
        id: 'russia-12',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdvVfcchh7WY6/y3c5vz7pjX7rA5uTT2KSEy0UhENsFzX9/XRR4w5MAICh4nm50F3RQLA.jpg',
        alt: 'Вид сверху на жука',
        orientation: 'land',
      },
    ],
  },
  {
    slug: 'kazakhstan',
    title: 'Казахстан',
    description:
      'Степные осы-блестянки, солнечные жуки и\u00A0редкие беспозвоночные горных предгорий.',
    heroImage: 'https://doop.design/a/2841gCcX4A.jpg',
    heroAlt: 'Оса-блестянка с каплями росы — Казахстан',
    heroPosition: '50% 45%',
    accentBg: '#1c2419',
    previewPhotos: [
      {
        id: 'kz-p1',
        src: 'https://doop.design/a/LxAoeHJtdR.jpg',
        alt: 'Паук на золотом листе',
        orientation: 'land',
      },
      {
        id: 'kz-p2',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdiHijlNahu2T/sZNGd79zunnDY699FXn-9n2k4uMCnXs2/I4x5eeRGa0W9V0Ku3bjEkg.jpg',
        alt: 'Жук-усач на фоне неба',
        orientation: 'land',
      },
      {
        id: 'kz-p3',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdkhsrdVmCu6M/tFf_OXTAlOQ-e3HyVNYYZYIzWFlNRvGi/qxLwEDoSDL9HY8RnhY9ufA.jpg',
        alt: 'Изумрудный жук-скакун',
        orientation: 'land',
      },
    ],
    photos: [
      {
        id: 'kz-1',
        src: 'https://doop.design/a/2841gCcX4A.jpg',
        alt: 'Оса-блестянка с каплями росы',
        orientation: 'land',
      },
      {
        id: 'kz-2',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYSopDF7zkmTY/WZ0alsqm43-yFFOJVKcjqK51HjRSra7U/yVeyjwWk6uG2AVSUJYnH1FshriJaZLaO/nVSirdFlDF5umY4pRpS8Un7Eco5T-1xP/7Tc0_BqEUo-gDKraPHXFOg.jpg',
        alt: 'Портрет степного насекомого',
        orientation: 'port',
      },
      {
        id: 'kz-3',
        src: 'https://doop.design/a/LxAoeHJtdR.jpg',
        alt: 'Паук на золотом листе',
        orientation: 'land',
      },
      {
        id: 'kz-4',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdiHijlNahu2T/sZNGd79zunnDY699FXn-9n2k4uMCnXs2/I4x5eeRGa0W9V0Ku3bjEkg.jpg',
        alt: 'Жук-усач на фоне голубого неба',
        orientation: 'land',
      },
      {
        id: 'kz-5',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYSopDF7zkmTY/WZ0alsqm43-yFFOJVKcjqK51HjRSra7U/yVeyjwWk6uG2AVSUJYnH1AvgZbS061rh/4eq7UzduFtb67EldIwCAXGv1ZfwZw1JU/G9_5o21tvBFT06pKzuvDtw.jpg',
        alt: 'Вертикальный макропортрет в предгорьях',
        orientation: 'port',
      },
      {
        id: 'kz-6',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdkx22zcCXZBN/9uc9FsbDQS1fr_wCizC1-8BHiXgJWDru/azAohgVUDvU9yip8gg4wJw.jpg',
        alt: 'Насекомое в степной траве',
        orientation: 'land',
      },
      {
        id: 'kz-7',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdgVO92LWTpq0/eDlI3knK_QQvpxXiMmkGsz8SokDoKV_l/CVeRMXG6nRqxHXiadueIEg.jpg',
        alt: 'Поведение в солнечной долине',
        orientation: 'land',
      },
      {
        id: 'kz-8',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdiemvW8HkVdy/YzA_vGZtL2jaUvdpy3UMYCqlO7L6zDSS/jXQAuqHoAkHKq1DJ9SBcSw.jpg',
        alt: 'Минималистичный макрокадр',
        orientation: 'land',
      },
      {
        id: 'kz-9',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdk2KutDg6GzQ/8rdJmCVYT7-wV4wH8zjfVSQgTBLLMbeU/dfJK8gB2tKelhQ3WYWO03g.jpg',
        alt: 'Насекомое на тонком стебле',
        orientation: 'land',
      },
      {
        id: 'kz-10',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdgLkriU7B07d/z1RNu-VdFs67dRqnvL7Chl5ccTiRCSP7/em1BJU0Zrs1N3JXEbsHBzg.jpg',
        alt: 'Силуэт и фактура в макро',
        orientation: 'land',
      },
      {
        id: 'kz-11',
        src: 'https://doop.design/a/UBQLb4uzWv.jpg',
        alt: 'Изумрудный жук-скакун анфас',
        orientation: 'port',
      },
      {
        id: 'kz-12',
        src: 'https://i.wfolio.ru/x/XEFEvE-Nu381pOR4oV5MYYXn06TIu-Jk/z-xIFWfWyYYPCPl3tpdlpng2J15e6GIF/MLmYZ6wZUGhTvW2F9exrdirXK2jvtD9x/oXhaiD4GnGYbarGJxfmnjV4zGL1OIGfD/mpS3iRp1f0V7_x47P3nVmg.jpg',
        alt: 'Макро на тёплом фоне',
        orientation: 'land',
      },
    ],
  },
];

export const ABOUT_ACCORDION_PHOTOS: MacroPhoto[] = [
  {
    id: 'about-1',
    src: 'https://i.wfolio.ru/x/2liGxMhJRjilwq8i78-UqZczLd56D3TA/sTnJtdZp03LsDDiOBzLXI-I2h26Bzrzc/MpYj59a9Ra6N9lHl5oGbteMbz_hwigIX/4eTnnbTlk9SXlzDvRHC6UDUaRdivNCyR/4GtlC7UbWPOY8y9G7SDWNA.jpg',
    alt: 'Макропортрет кузнечика на синем фоне',
    orientation: 'land',
  },
  {
    id: 'about-2',
    src: 'https://doop.design/a/2841gCcX4A.jpg',
    alt: 'Оса-блестянка с каплями росы',
    orientation: 'land',
  },
  {
    id: 'about-3',
    src: 'https://doop.design/a/z3Y5oSgukE.jpg',
    alt: 'Долгоносик на алом лепестке',
    orientation: 'land',
  },
  {
    id: 'about-4',
    src: 'https://doop.design/a/S4-LTQr2O_.jpg',
    alt: 'Паук-скакунчик на зелёном листе',
    orientation: 'land',
  },
];
