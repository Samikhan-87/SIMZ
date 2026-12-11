export type GalleryMood = 'Color & Texture' | 'Drapery' | 'Architecture';

export interface GalleryPlate {
  id: string;
  plateNumber: string;
  title: string;
  study: string;
  mood: GalleryMood;
  caption: string;
  image: string;
  objectPosition?: string;
}

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'plate-01',
    plateNumber: 'Plate I',
    title: 'Golden Colonnade',
    study: 'Sandstone & Olive Sunlight',
    mood: 'Architecture',
    caption:
      'Late-afternoon sun washing across travertine arches, pairing earthy olive and warm ivory suiting with quiet architectural stride.',
    image: '/images/interlude-campaign.jpg',
    objectPosition: 'object-center',
  },
  {
    id: 'plate-02',
    plateNumber: 'Plate II',
    title: 'The Five-Bolt Palette',
    study: 'Ivory, Champagne, Olive, Ink & Oxblood',
    mood: 'Color & Texture',
    caption:
      'Five signature unstitched lengths stacked on honed limestone beside brass tailoring shears—from luminous ivory cotton to deep ceremonial burgundy.',
    image: '/images/story-atelier.jpg',
    objectPosition: 'object-center',
  },
  {
    id: 'plate-03',
    plateNumber: 'Plate III',
    title: 'Luster on Travertine',
    study: 'Champagne Boski Drape',
    mood: 'Drapery',
    caption:
      'Fluid folds of warm champagne boski cascading across raw porous stone in soft directional daylight.',
    image: '/images/cat-boski.jpg',
    objectPosition: 'object-center',
  },
  {
    id: 'plate-04',
    plateNumber: 'Plate IV',
    title: 'Nocturne in Oxblood',
    study: 'Raw-Silk Jacquard Relief',
    mood: 'Color & Texture',
    caption:
      'Rich burgundy and deep obsidian jacquards sculpted in dramatic studio light, highlighting subtle geometric weave depth.',
    image: '/images/cat-festive.jpg',
    objectPosition: 'object-center',
  },
  {
    id: 'plate-05',
    plateNumber: 'Plate V',
    title: 'Sunlit Walnut & Slub',
    study: 'Desert Sand Karandi',
    mood: 'Drapery',
    caption:
      'Warm sand and taupe slub karandi draped across dark walnut as afternoon window shadows trace the natural grain.',
    image: '/images/cat-karandi.jpg',
    objectPosition: 'object-center',
  },
  {
    id: 'plate-06',
    plateNumber: 'Plate VI',
    title: 'Highland Merino & Shawl',
    study: 'Charcoal & Espresso Wool',
    mood: 'Color & Texture',
    caption:
      'Deep charcoal and warm espresso merino lengths resting beside a woven herringbone wool shawl on weathered stone.',
    image: '/images/cat-winter.jpg',
    objectPosition: 'object-center',
  },
  {
    id: 'plate-07',
    plateNumber: 'Plate VII',
    title: 'Bone & Pale Sage Plinth',
    study: 'Egyptian Cotton Daylight',
    mood: 'Architecture',
    caption:
      'Crisp bone-white and pale sage cotton lengths draped over limestone under clean architectural window shadows.',
    image: '/images/cat-cotton.jpg',
    objectPosition: 'object-center',
  },
  {
    id: 'plate-08',
    plateNumber: 'Plate VIII',
    title: 'Warp, Weft & Selvedge',
    study: 'Macro Weave Geometry',
    mood: 'Color & Texture',
    caption:
      'Close tactile study of warm ivory Egyptian cotton overlapping textured oatmeal slub weave in raking sunlight.',
    image: '/images/macro-weave.jpg',
    objectPosition: 'object-center',
  },
  {
    id: 'plate-09',
    plateNumber: 'Plate IX',
    title: 'Liquid Champagne',
    study: 'Macro Silk-Blend Folds',
    mood: 'Drapery',
    caption:
      'Sculpted golden-ivory highlights across high-twist boski fabric, captured in unhurried stillness.',
    image: '/images/macro-drape.jpg',
    objectPosition: 'object-center',
  },
];
