export interface ClientReview {
  id: string;
  author: string;
  city: string;
  fabricName: string;
  fabricSlug: string;
  categoryLabel: string;
  cutPurchased: string;
  rating: number;
  dateLabel: string;
  headline: string;
  comment: string;
}

export const INITIAL_REVIEWS: ClientReview[] = [
  {
    id: 'rev-01',
    author: 'Hamza Tariq',
    city: 'Lahore',
    fabricName: 'Al-Noor Giza Reserve',
    fabricSlug: 'al-noor-giza-ivory-cotton',
    categoryLabel: 'Egyptian Cotton',
    cutPurchased: '4.5m Standard Suit',
    rating: 5,
    dateLabel: 'November 2026',
    headline: 'Holds a razor-clean collar all afternoon',
    comment:
      'Pre-soaked the cloth overnight as advised before sending it to my darzi in Gulberg. The weave tightened up cleanly with zero shrinkage surprise and keeps a crisp fall through Lahore heat.',
  },
  {
    id: 'rev-02',
    author: 'Saadullah Khan',
    city: 'Islamabad',
    fabricName: 'Lahore Archive Boski',
    fabricSlug: 'lahore-archive-pure-boski',
    categoryLabel: 'Pure Boski',
    cutPurchased: '5.0m Extended Suit',
    rating: 5,
    dateLabel: 'November 2026',
    headline: 'Subtle champagne cast without plastic shine',
    comment:
      'At 6\'2" I usually struggle with standard four-meter cuts, so having a true 5.0m × 58" length was decisive. Fluid drape, calm luster under daylight, and proper French-seam weight.',
  },
  {
    id: 'rev-03',
    author: 'Zain Raza',
    city: 'Karachi',
    fabricName: 'Margalla Matte Suiting',
    fabricSlug: 'margalla-matte-wash-wear',
    categoryLabel: 'Wash & Wear',
    cutPurchased: '4.5m Standard Suit',
    rating: 5,
    dateLabel: 'October 2026',
    headline: 'Muted olive tone that travels effortlessly',
    comment:
      'Wore the olive Wash & Wear from an early flight straight into an evening dinner—almost zero creasing around the elbows or lap. Matte finish reads like fine wool suiting.',
  },
  {
    id: 'rev-04',
    author: 'Bilal Siddiqui',
    city: 'Multan',
    fabricName: 'Shahi Oxblood Jacquard',
    fabricSlug: 'shahi-oxblood-raw-silk',
    categoryLabel: 'Festive & Waistcoat',
    cutPurchased: '2.25m Waistcoat Cut',
    rating: 5,
    dateLabel: 'October 2026',
    headline: 'Understated depth for nikah & evening wear',
    comment:
      'Ordered the 2.25m cut in deep burgundy for a Mandarin-collar waistcoat over ivory cotton. The tonal self-jacquard catches light quietly without any loud embroidery.',
  },
  {
    id: 'rev-05',
    author: 'Usman Farooq',
    city: 'Rawalpindi',
    fabricName: 'Karakoram Merino Wool',
    fabricSlug: 'karakoram-merino-wool',
    categoryLabel: 'Merino Wool',
    cutPurchased: '4.5m Standard Suit',
    rating: 5,
    dateLabel: 'December 2026',
    headline: 'Warm 260 GSM handfeel without itchiness',
    comment:
      'Storm slate color looks refined indoors and outdoors. Heavy enough for crisp December mornings in Pindi while still breathing comfortably inside.',
  },
  {
    id: 'rev-06',
    author: 'Arsalan Afridi',
    city: 'Peshawar',
    fabricName: 'Thar Slub Karandi',
    fabricSlug: 'thar-slub-karandi-length',
    categoryLabel: 'Karandi Weave',
    cutPurchased: '5.0m Extended Suit',
    rating: 4,
    dateLabel: 'October 2026',
    headline: 'Rich desert sand texture and honest selvedge',
    comment:
      'The irregular slub gives the sand tone real visual character up close. Pairs well with dark walnut buttons and an unlined winter vest.',
  },
];
