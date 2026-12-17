export type CharacterPoseKey = 'front' | 'side' | 'walking';

export interface SpriteBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface CharacterProfile {
  id: 'pink' | 'light-blue' | 'black' | 'yellow' | 'rainbow';
  name: string;
  companionName: string;
  roleTitle: string;
  description: string;
  favoriteActivity: string;
  accentColor: string;
  softBg: string;
  borderColor: string;
  reactionText: string;
  reactionEmoji: string;
  sheetUrl: string;
  sheetWidth: number;
  sheetHeight: number;
  poses: Record<CharacterPoseKey, SpriteBox>;
}

export interface GameFeature {
  id: string;
  number: string;
  title: string;
  description: string;
  artworkUrl: string;
  artworkAlt: string;
  iconType: 'world' | 'companions' | 'sprout' | 'compass';
}

export interface WorldEnvironment {
  id: string;
  title: string;
  timeOfDay: string;
  description: string;
  imageUrl: string;
  alt: string;
}

export interface GameplayShot {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  alt: string;
}

export const OFFICIAL_ASSETS = {
  logo: '/assets/aistudio/GAME_LOGO_a6baaadf.png',
  palette: '/assets/aistudio/COLOR_PALETTE_916583a7.png',
  uiFrames: '/assets/aistudio/EMPTY_UI_FRAMES_AND_ICON_FRAMES_55a3ff6f.png',
  uiIcons: '/assets/aistudio/ICONS_and_UI_REFERRENCE_e5fc4f35.png',
  promo: {
    goldenGarden: '/assets/aistudio/Frame_1_0fd73d8b.png',
    sunnyHill: '/assets/aistudio/Frame_2_82d45163.png',
    starryOak: '/assets/aistudio/Frame_3_a8e22372.png',
    meadowTrail: '/assets/aistudio/Frame_4_91d05a5d.png',
  },
} as const;

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'pink',
    name: 'Pink',
    companionName: 'Lily',
    roleTitle: 'Gentle Garden Caretaker',
    description:
      'Kind-hearted and attentive, Pink tends every fragile seedling with a trusty watering can and greets each morning bloom with quiet joy.',
    favoriteActivity: 'Watering glowing sprouts along sunny soil beds',
    accentColor: '#a35b70',
    softBg: '#f9ecee',
    borderColor: '#d99a9a',
    reactionText: 'Bloom brighter!',
    reactionEmoji: '🌷',
    sheetUrl: '/assets/aistudio/CHARACTER_LILY_95923d93.png',
    sheetWidth: 1344,
    sheetHeight: 469,
    poses: {
      front: { x: 55, y: 0, w: 398, h: 469 },
      side: { x: 478, y: 0, w: 376, h: 469 },
      walking: { x: 864, y: 0, w: 424, h: 469 },
    },
  },
  {
    id: 'light-blue',
    name: 'Light Blue',
    companionName: 'Bob',
    roleTitle: 'Cheerful Harvest Helper',
    description:
      'Playful and eager to lend a paw, Light Blue carries woven baskets of freshly gathered bulbs and leads friends down winding stream trails.',
    favoriteActivity: 'Gathering dewy harvests and crafting garden paths',
    accentColor: '#577297',
    softBg: '#eaf3f8',
    borderColor: '#99c5de',
    reactionText: 'Fresh harvest!',
    reactionEmoji: '💧',
    sheetUrl: '/assets/aistudio/CHARACTER_BOB_8b8df0df.png',
    sheetWidth: 1344,
    sheetHeight: 470,
    poses: {
      front: { x: 48, y: 0, w: 398, h: 470 },
      side: { x: 500, y: 0, w: 348, h: 470 },
      walking: { x: 896, y: 0, w: 400, h: 470 },
    },
  },
  {
    id: 'black',
    name: 'Black',
    companionName: 'Bat',
    roleTitle: 'Curious Twilight Explorer',
    description:
      'Calm, observant, and endlessly curious, Black watches over glowing dusk mushrooms and spots hidden forest wonders others overlook.',
    favoriteActivity: 'Inspecting starlight fungi under quiet canopies',
    accentColor: '#353738',
    softBg: '#eceee9',
    borderColor: '#818b83',
    reactionText: 'Found a clue!',
    reactionEmoji: '🍄',
    sheetUrl: '/assets/aistudio/CHARACTER_BAT_5b2139fd.png',
    sheetWidth: 1344,
    sheetHeight: 516,
    poses: {
      front: { x: 50, y: 0, w: 402, h: 516 },
      side: { x: 496, y: 0, w: 352, h: 516 },
      walking: { x: 916, y: 0, w: 380, h: 516 },
    },
  },
  {
    id: 'yellow',
    name: 'Yellow',
    companionName: 'Honey',
    roleTitle: 'Sunny Soil Sprout-Keeper',
    description:
      'Bright-spirited and full of warmth, Yellow digs tidy plots in sunlit earth and celebrates every Sun Sprout that breaks through the soil.',
    favoriteActivity: 'Planting golden seeds in terraced sunlit plots',
    accentColor: '#b08434',
    softBg: '#fbf5db',
    borderColor: '#eeba77',
    reactionText: 'Sunny sprout!',
    reactionEmoji: '🌻',
    sheetUrl: '/assets/aistudio/CHARACTER_HONEY_5edce41f.png',
    sheetWidth: 1344,
    sheetHeight: 454,
    poses: {
      front: { x: 38, y: 0, w: 372, h: 454 },
      side: { x: 510, y: 0, w: 324, h: 454 },
      walking: { x: 932, y: 0, w: 374, h: 454 },
    },
  },
  {
    id: 'rainbow',
    name: 'Rainbow',
    companionName: 'Twinkle',
    roleTitle: 'Lantern Guide of the Grove',
    description:
      'Vibrant and full of wonder, Rainbow carries a warm lantern across meadows and twilight groves, bringing all five companions together.',
    favoriteActivity: 'Lighting evening trails and guiding shared discoveries',
    accentColor: '#694a87',
    softBg: '#f3ecf8',
    borderColor: '#c89dd1',
    reactionText: 'Follow the glow!',
    reactionEmoji: '✨',
    sheetUrl: '/assets/aistudio/CHARACTER_TWINKLE_c67ad98c.png',
    sheetWidth: 1344,
    sheetHeight: 474,
    poses: {
      front: { x: 52, y: 0, w: 388, h: 474 },
      side: { x: 502, y: 0, w: 340, h: 474 },
      walking: { x: 902, y: 0, w: 392, h: 474 },
    },
  },
];

export const GAME_FEATURES: GameFeature[] = [
  {
    id: 'whimsical-world',
    number: '01',
    title: 'WHIMSICAL PIXEL WORLD',
    description:
      'Explore beautiful handcrafted pixel landscapes with rolling hills, winding paths, leafy trees and mushrooms.',
    artworkUrl: OFFICIAL_ASSETS.promo.sunnyHill,
    artworkAlt: 'Sunlit rolling hills with giant sprouts, trees, mushrooms, and five companions',
    iconType: 'world',
  },
  {
    id: 'companion-cast',
    number: '02',
    title: 'CHARMING COMPANION CAST',
    description:
      'Meet five colorful companions who bring personality and charm to every adventure.',
    artworkUrl: OFFICIAL_ASSETS.promo.starryOak,
    artworkAlt: 'All five colorful companions gathered beneath a starry grand oak tree',
    iconType: 'companions',
  },
  {
    id: 'grow-nurture',
    number: '03',
    title: 'GROW & NURTURE',
    description:
      'Plant, water and care for magical seedlings as they blossom into beautiful scenery.',
    artworkUrl: OFFICIAL_ASSETS.promo.goldenGarden,
    artworkAlt: 'Companions watering glowing seedlings, digging plots, and harvesting garden crops',
    iconType: 'sprout',
  },
  {
    id: 'relaxed-exploration',
    number: '04',
    title: 'RELAXED EXPLORATION',
    description:
      'Explore peaceful valleys, streams and open trails at your own pace.',
    artworkUrl: OFFICIAL_ASSETS.promo.meadowTrail,
    artworkAlt: 'Five companions strolling along a sunlit country trail toward distant windmills',
    iconType: 'compass',
  },
];

export const WORLD_ENVIRONMENTS: WorldEnvironment[] = [
  {
    id: 'lantern-oak',
    title: 'Lantern Oak Meadow',
    timeOfDay: 'Afternoon Breeze',
    description:
      'Rolling green hills and a clear winding brook surrounding an ancient fenced oak hung with warm brass lanterns and wild mushrooms.',
    imageUrl: '/assets/aistudio/ENVIRONMENT_01_993ce9e0.png',
    alt: 'Sunny meadow with a winding stream and a grand lantern-lit oak tree',
  },
  {
    id: 'twilight-grove',
    title: 'Twilight Sprout Grove',
    timeOfDay: 'Firefly Evening',
    description:
      'Elevated rope bridges weave between towering forest trunks above terraced beds of luminous sprouts and bioluminescent mushrooms.',
    imageUrl: '/assets/aistudio/ENVIRONMENT_02_b2dbf9c1.png',
    alt: 'Twilight forest grove with rope bridges, lanterns, glowing sprout beds, and mushrooms',
  },
  {
    id: 'terraced-valley',
    title: 'Sunlit Terraced Valley',
    timeOfDay: 'Golden Morning',
    description:
      'Lush hillside garden beds linked by stone walls, wooden bridges, and spinning waterwheels below a quiet valley windmill.',
    imageUrl: '/assets/aistudio/ENVIRONMENT_03_1b19d841.png',
    alt: 'Sunlit terraced farm valley with wooden bridges, waterwheels, garden beds, and windmill',
  },
  {
    id: 'willow-lake',
    title: 'Moonlit Willow Lake',
    timeOfDay: 'Dusk & Starlight',
    description:
      'A tranquil lakeside dock beneath a crescent moon, where hanging lanterns sway over lily pads and a gentle waterfall feeds the cove.',
    imageUrl: '/assets/aistudio/ENVIRONMENT_04_ff01b8b5.png',
    alt: 'Moonlit Willow Lake with wooden dock, rowboat, waterfall, and glowing lanterns',
  },
];

export const GAMEPLAY_SCREENSHOTS: GameplayShot[] = [
  {
    id: 'gameplay-01',
    title: 'Nurturing Terraced Seedlings',
    caption: 'Pink and Light Blue tend hillside sprout plots beside rushing stream waterfalls.',
    imageUrl: '/assets/aistudio/GAMEPLAY_01_b6b86405.png',
    alt: 'Gameplay screenshot showing Pink and Light Blue watering terraced seedlings with quest UI',
  },
  {
    id: 'gameplay-02',
    title: 'Seed Selection & Sun Sprouts',
    caption: 'Choose from Green Sprouts, rare Sun Sprouts, and epic Moon Blooms to plant across your plots.',
    imageUrl: '/assets/aistudio/GAMEPLAY_02_71519bac.png',
    alt: 'Gameplay screenshot showing Yellow planting a glowing Sun Sprout with Seed Select panel open',
  },
  {
    id: 'gameplay-03',
    title: 'Twilight Gathering Event',
    caption: 'Harvest luminous star spores beneath the ancient tree while fireflies drift through the grove.',
    imageUrl: '/assets/aistudio/GAMEPLAY_03_440ea9ac.png',
    alt: 'Gameplay screenshot showing Rainbow and Black harvesting a glowing sprout during Twilight Gathering',
  },
  {
    id: 'gameplay-04',
    title: 'Sprout Nursery & Land Building',
    caption: 'Unlock new valley plots and place greenhouses, stone paths, wells, and benches in decorate mode.',
    imageUrl: '/assets/aistudio/GAMEPLAY_04_44c7e08e.png',
    alt: 'Gameplay screenshot showing construction mode placing a Sprout Nursery with companions nearby',
  },
];

export const RELEASE_INFO = {
  game: 'SPROUTS AND LANDS',
  developer: 'Mosslight Studio',
  genre: 'Cozy Pixel-Art Adventure',
  releaseDateLabel: '24 February 2027',
  releaseTimeLabel: '3:30 PM IST',
  // 24 February 2027 at 15:30 IST (+05:30)
  releaseIsoTimestamp: '2027-02-24T15:30:00+05:30',
  platforms: ['Steam', 'Epic Games Store'] as const,
  price: 'FREE',
  gameMode: 'Single Player',
} as const;
