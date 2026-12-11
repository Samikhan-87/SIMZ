import { Collection } from '../types/commerce';

export const COLLECTIONS: Collection[] = [
  {
    slug: 'egyptian-cotton',
    indexNumber: '01',
    title: 'Egyptian Cotton',
    editorialTagline: 'Long-staple crispness with breathable poise.',
    description:
      'Double-mercerized long-staple cotton and refined latha weaves engineered for warm Pakistani daylight—structured enough to hold a sharp collar, light enough to breathe effortlessly.',
    seasonTag: 'Summer & All-Season',
    heroImage: '/images/cat-cotton.jpg',
    layoutVariant: 'left-wide',
  },
  {
    slug: 'pure-boski',
    indexNumber: '02',
    title: 'Pure Boski',
    editorialTagline: 'Liquid drape with quiet champagne luster.',
    description:
      'Signature high-twist spun silk-feel boski lengths celebrated for supple fall, understated warmth, and an unmistakable natural sheen across ceremonial and Friday wear.',
    seasonTag: 'All-Season Heritage',
    heroImage: '/images/cat-boski.jpg',
    layoutVariant: 'right-wide',
  },
  {
    slug: 'wash-and-wear',
    indexNumber: '03',
    title: 'Wash & Wear',
    editorialTagline: 'Tailored discipline from dawn to dusk.',
    description:
      'Fine-twill micro-suiting blends engineered to resist creasing through long travel days and formal gatherings while retaining a clean, matte architectural handfeel.',
    seasonTag: 'Year-Round Utility',
    heroImage: '/images/cat-washwear.jpg',
    layoutVariant: 'left-wide',
  },
  {
    slug: 'karandi-weave',
    indexNumber: '04',
    title: 'Karandi Weave',
    editorialTagline: 'Tactile slub character grounded in earth tones.',
    description:
      'Artisanal slub-yarn textured karandi woven with subtle surface depth—bringing quiet warmth and organic shadow to mid-season and autumn tailoring.',
    seasonTag: 'Autumn & Mid-Season',
    heroImage: '/images/cat-karandi.jpg',
    layoutVariant: 'right-wide',
  },
  {
    slug: 'merino-wool',
    indexNumber: '05',
    title: 'Merino Wool Suiting',
    editorialTagline: 'Fine brushed warmth, disciplined silhouette.',
    description:
      'Brushed merino wool and fine winter twill blends engineered for crisp northern mornings—delivering breathable warmth with calm charcoal, espresso, and slate palettes.',
    seasonTag: 'Winter Edit',
    heroImage: '/images/cat-winter.jpg',
    layoutVariant: 'left-wide',
  },
  {
    slug: 'festive-waistcoat',
    indexNumber: '06',
    title: 'Festive & Waistcoat Edit',
    editorialTagline: 'Ceremonial depth in raw silk and jacquard.',
    description:
      'Richly textured raw-silk suitings and tonal self-jacquard waistcoat lengths in deep burgundy, obsidian ink, and antique bronze for evening occasions.',
    seasonTag: 'Ceremonial',
    heroImage: '/images/cat-festive.jpg',
    layoutVariant: 'right-wide',
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
