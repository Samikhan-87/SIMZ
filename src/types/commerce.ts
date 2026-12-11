export type CollectionSlug =
  | 'egyptian-cotton'
  | 'pure-boski'
  | 'wash-and-wear'
  | 'karandi-weave'
  | 'merino-wool'
  | 'festive-waistcoat';

export type AvailabilityStatus = 'in_stock' | 'limited' | 'out_of_stock';

export interface ProductShade {
  id: string;
  name: string;
  hex: string;
  image: string;
  secondaryImage: string;
  inStock: boolean;
}

export interface CutOption {
  id: string;
  label: string;
  meters: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  collection: CollectionSlug;
  categoryLabel: string;
  pricePKR: number;
  isNewArrival: boolean;
  isFeatured: boolean;
  availability: AvailabilityStatus;
  composition: string;
  weightGSM: number;
  widthInches: number;
  season: 'All Season' | 'Summer' | 'Mid-Season' | 'Winter' | 'Ceremonial';
  weaveType: string;
  careInstructions: string;
  includedPieces: string;
  description: string;
  editorialNote: string;
  shades: ProductShade[];
  cutOptions: CutOption[];
  gridSpan?: 'wide' | 'tall' | 'standard';
}

export interface Collection {
  slug: CollectionSlug;
  indexNumber: string;
  title: string;
  editorialTagline: string;
  description: string;
  seasonTag: string;
  heroImage: string;
  layoutVariant: 'left-wide' | 'right-wide' | 'editorial-split';
}

export interface CartItem {
  productId: string;
  shadeId: string;
  cutId: string;
  quantity: number;
}

export interface TailorNotes {
  collarInches: string;
  chestInches: string;
  shoulderInches: string;
  sleeveInches: string;
  kameezLengthInches: string;
  shalwarLengthInches: string;
  cuffStyle: string;
  notes: string;
}
