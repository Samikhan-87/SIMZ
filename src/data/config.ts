export const STOREFRONT_CONFIG = {
  brandName: 'SIMZ',
  tagline: 'Tradition, Reimagined.',
  announcement: {
    enabled: true,
    text: 'UNSTITCHED MENSWEAR PREVIEW — STANDARD 4.5M & 5.0M SUITING LENGTHS · CONFIGURABLE STOREFRONT DEMO',
    ctaLabel: 'Explore New Arrivals',
    ctaTo: '/new-arrivals',
  },
  demoNotice:
    'Interactive Storefront Demo: Catalog items, pricing, and policy details shown here are sample data for preview. Live payment processing and order fulfillment are not connected.',
  freeShippingThresholdPKR: 12000,
  standardShippingPKR: 350,
  contactEmail: 'concierge@simz-atelier.example',
  social: [
    { label: 'Instagram', handle: '@simz.atelier', href: '/story' },
    { label: 'Lookbook Archive', handle: 'Volume I', href: '/collections/egyptian-cotton' },
  ],
  policies: {
    shipping: {
      title: 'Shipping & Dispatch',
      summary: 'Configurable domestic & international dispatch guidelines.',
      items: [
        {
          heading: 'Standard Domestic Dispatch (Configurable)',
          body: 'In a live deployment, standard courier dispatch across major Pakistani cities (Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad) is configured for 2–4 working days once an order is confirmed.',
        },
        {
          heading: 'Complimentary Shipping Threshold',
          body: 'Sample storefront threshold is currently configured at PKR 12,000. Orders below this value display a flat PKR 350 courier estimate in the preview bag.',
        },
        {
          heading: 'Presentation Packaging',
          body: 'Each unstitched length is folded around archival tissue and packed in a minimal rigid SIMZ presentation sleeve to prevent deep creasing in transit.',
        },
      ],
    },
    exchanges: {
      title: 'Returns & Exchanges',
      summary: 'Unstitched fabric inspection and exchange policy.',
      items: [
        {
          heading: 'Unaltered Fabric Requirement',
          body: 'Because SIMZ sells unstitched suiting by measured length, fabrics remain eligible for exchange only if uncut, unwashed, un-pressed, and returned in original packaging.',
        },
        {
          heading: 'Inspection Before Tailoring',
          body: 'We always advise inspecting the full 4.5m or 5.0m fabric length under natural daylight and verifying selvedge measurements with your tailor prior to cutting.',
        },
        {
          heading: 'Exchange Window (Configurable)',
          body: 'Standard storefront configuration allows a 14-day exchange window from delivery for unused lengths with intact SIMZ fold tags.',
        },
      ],
    },
    care: {
      title: 'Fabric Care & Tailoring',
      summary: 'Preserving natural fibers, boski sheen, and crisp cotton handfeel.',
      items: [
        {
          heading: 'Pre-Soak Before Stitching (Cotton & Latha)',
          body: 'Natural long-staple Egyptian cotton and crisp latha benefit from a gentle cold-water pre-soak and shade dry before your master tailor takes scissors to the cloth.',
        },
        {
          heading: 'Pure Boski & Silk Blends',
          body: 'Avoid harsh agitation or direct sunlight when drying. Steam press on a low silk setting using a damp muslin pressing cloth to preserve natural luster.',
        },
        {
          heading: 'Merino Wool & Silk-Jacquard Blends',
          body: 'Dry-clean recommended for merino wool-rich winter blends and textured festive jacquards to retain structural drape across seasons.',
        },
      ],
    },
    faq: {
      title: 'Frequently Asked Questions',
      summary: 'Sizing, unstitched yardage, and tailoring clarity.',
      items: [
        {
          heading: 'Are SIMZ suits sold stitched or unstitched?',
          body: 'Every garment piece in the SIMZ catalog is sold exclusively as unstitched fabric length—designed to be cut and tailored to your personal proportions by your darzi or bespoke house.',
        },
        {
          heading: 'Is 4.5 meters sufficient for a complete Shalwar Kameez?',
          body: 'Yes. At a generous 58-inch (approx. 147 cm) double width, 4.5 meters comfortably accommodates a standard men’s Shalwar Kameez up to height 6\'1" and chest 44". For taller frames or looser cuts, select the 5.0m Extended Cut.',
        },
        {
          heading: 'Can I save my measurements here?',
          body: 'Yes. Open the Client Profile panel in the top navigation to store your personal collar, chest, sleeve, and kameez measurements locally in your browser for reference.',
        },
      ],
    },
    privacy: {
      title: 'Privacy Notice',
      summary: 'Local browser storage and zero tracking clarity.',
      items: [
        {
          heading: 'Local Demo Storage Only',
          body: 'Your shopping bag, saved wishlist items, and personal tailoring measurement card are saved solely inside your browser’s localStorage. No personal data or payment credentials are transmitted.',
        },
        {
          heading: 'Newsletter Form Behavior',
          body: 'Submitting your email in the newsletter field validates the address locally and shows an editorial preview confirmation without external transmission.',
        },
      ],
    },
    terms: {
      title: 'Terms of Storefront',
      summary: 'Demo catalog conditions and color accuracy notes.',
      items: [
        {
          heading: 'Display & Lighting Variance',
          body: 'Editorial campaign photography is shot under warm studio daylight. Subtle tonal shifts may appear depending on screen calibration.',
        },
        {
          heading: 'Preview Disclaimer',
          body: 'This application serves as an interactive architectural storefront demonstration for SIMZ men’s unstitched suiting.',
        },
      ],
    },
  },
} as const;

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}
