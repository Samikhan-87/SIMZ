import React from 'react';
import { Scissors } from 'lucide-react';
import { EditorialImage } from '../components/ui/EditorialImage';
import { ArrowLink } from '../components/ui/ArrowLink';
import { useStore } from '../context/StoreContext';

export const StoryPage: React.FC = () => {
  const { openAccount } = useStore();

  return (
    <main className="bg-[#F7F3EC] pb-24">
      <section className="border-b border-[#141311]/12 bg-[#FAF7F2] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B655C] mb-4">
                SIMZ / Philosophy &amp; Yardage
              </p>
              <h1 className="font-serif font-light text-5xl sm:text-7xl leading-[0.96] text-[#141311]">
                Tradition, <span className="italic">Reimagined.</span>
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#141311]/85 max-w-xl">
                SIMZ approaches Pakistani men’s unstitched suiting with architectural restraint: honest fibers, calm mineral palettes, and generous loom widths designed to honor the relationship between wearer, cloth, and master tailor.
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <EditorialImage
                src="/images/story-atelier.jpg"
                alt="Stacked SIMZ unstitched suiting lengths and tailoring shears"
                aspectClass="aspect-[4/5]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Yardage & Cut Guide */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B655C] mb-3">
              Measuring Your Cut
            </p>
            <h2 className="font-serif text-4xl font-light text-[#141311]">
              Unstitched Yardage Guide
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#141311]/80">
              All SIMZ suiting lengths are cut from full 58-inch (147 cm) wide bolts. Selecting the right meterage ensures your tailor has ample cloth for crisp collars, generous hem allowances, and comfortable drape.
            </p>
            <button
              type="button"
              onClick={openAccount}
              className="mt-7 inline-flex items-center gap-2.5 border border-[#141311] bg-[#141311] px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#F7F3EC] hover:bg-[#3B4737] hover:border-[#3B4737] cursor-pointer"
            >
              <Scissors className="h-3.5 w-3.5" />
              <span>Open My Tailor Card</span>
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                cut: '4.5 Meters',
                width: '58" Width',
                use: 'Standard Men’s Shalwar Kameez',
                detail:
                  'Accommodates standard silhouettes up to 6\'1" height and 44" chest with traditional straight or tapered trouser/shalwar.',
              },
              {
                cut: '5.0 Meters',
                width: '58" Width',
                use: 'Extended & Tall Tailoring',
                detail:
                  'Recommended for heights above 6\'1", wider chest proportions, long-hem kurtas, or generous pleated shalwars.',
              },
              {
                cut: '2.25 Meters',
                width: '58" Width',
                use: 'Ceremonial Waistcoat Cut',
                detail:
                  'Dedicated cut in raw silk and tonal jacquard designed for a structured Mandarin-collar men’s waistcoat.',
              },
            ].map((card) => (
              <div
                key={card.cut}
                className="border border-[#141311]/14 bg-[#FAF7F2] p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <p className="font-num text-[10px] uppercase tracking-[0.2em] text-[#6B655C]">
                    {card.width}
                  </p>
                  <h3 className="mt-2 font-num text-2xl sm:text-3xl font-light text-[#141311]">{card.cut}</h3>
                  <p className="mt-1 text-xs font-medium text-[#3B4737]">{card.use}</p>
                </div>
                <p className="text-xs leading-relaxed text-[#6B655C]">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-[#141311]/12 flex justify-between items-center">
          <ArrowLink to="/shop" label="Explore All Unstitched Fabrics" />
        </div>
      </section>
    </main>
  );
};
