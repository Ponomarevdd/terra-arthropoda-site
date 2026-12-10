import { withBase } from '../utils/paths';

export interface GearItem {
  role: string;
  name: string;
  image: string;
  alt: string;
}

const gearImg = (slug: string): string => withBase(`/images/gear/${slug}.webp`);

export const PRIMARY_GEAR: GearItem[] = [
  {
    role: 'Камера',
    name: 'Olympus OM System OM-1',
    image: gearImg('om-1'),
    alt: 'Olympus OM System OM-1',
  },
  {
    role: 'Объектив',
    name: 'M.Zuiko Digital ED 90\u00A0mm F3.5 Macro IS PRO',
    image: gearImg('mzuiko-90-macro'),
    alt: 'M.Zuiko Digital ED 90 mm F3.5 Macro IS PRO',
  },
  {
    role: 'Вспышка',
    name: 'Godox V860III',
    image: gearImg('godox-v860iii'),
    alt: 'Godox V860III',
  },
  {
    role: 'Рассеиватель',
    name: 'Купол из\u00A0пластика',
    image: gearImg('diffuser-dome'),
    alt: 'Рассеиватель — купол из пластика',
  },
];

export const ADDITIONAL_GEAR: GearItem[] = [
  {
    role: 'Камера для блога',
    name: 'DJI Osmo Pocket 3',
    image: gearImg('osmo-pocket-3'),
    alt: 'DJI Osmo Pocket 3',
  },
  {
    role: 'Микрофон',
    name: 'DJI Mic 2',
    image: gearImg('dji-mic-2'),
    alt: 'DJI Mic 2',
  },
  {
    role: 'Телеконвертер',
    name: 'Olympus M.Zuiko MC14 1,4x',
    image: gearImg('mzuiko-mc14'),
    alt: 'Olympus M.Zuiko MC14 1,4x',
  },
];
