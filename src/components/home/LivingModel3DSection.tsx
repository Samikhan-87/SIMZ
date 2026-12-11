import React, { useRef, useState } from 'react';
import { useMotionValueEvent, useScroll, useVelocity } from 'framer-motion';
import { LivingSilhouetteCanvas, LightMood } from '../three/LivingSilhouetteCanvas';
import { ArrowLink } from '../ui/ArrowLink';

interface StagePhase {
  roman: string;
  label: string;
  title: string;
  body: string;
}

const PHASES: StagePhase[] = [
  {
    roman: 'I',
    label: 'The Draped Shawl',
    title: 'Living cloth over the shoulder.',
    body: 'Scroll to turn the silhouette in studio space. Woven shawl folds respond smoothly to motion, revealing tactile depth without rigid synthetic stiffness.',
  },
  {
    roman: 'II',
    label: 'The Kameez Cut',
    title: 'Structured Ban collar & clean fall.',
    body: 'Cut from 58-inch double-width Egyptian cotton and spun blends—balanced across the shoulders so the kameez drops vertically beneath a layered shawl.',
  },
  {
    roman: 'III',
    label: 'Tailored Presence',
    title: 'Measured in 4.5m & 5.0m lengths.',
    body: 'Every unstitched piece gives your master tailor the cloth required for full cuffs, clean side seams, and unhurried movement in stride.',
  },
];

const LIGHT_MOODS: { id: LightMood; label: string }[] = [
  { id: 'morning', label: 'Morning Stone' },
  { id: 'golden', label: 'Golden Hour' },
  { id: 'velvet', label: 'Evening Velvet' },
];

export const LivingModel3DSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const [lightMood, setLightMood] = useState<LightMood>('morning');
  const [yawDeg, setYawDeg] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const velocity = useVelocity(scrollYProgress);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollProgress(Math.max(0, Math.min(1, latest)));
  });

  useMotionValueEvent(velocity, 'change', (latest) => {
    setScrollVelocity(latest);
  });

  const activePhaseIdx = scrollProgress < 0.36 ? 0 : scrollProgress < 0.68 ? 1 : 2;
  const activePhase = PHASES[activePhaseIdx];

  return (
    <section
      ref={sectionRef}
      aria-label="3D Silhouette and Shawl Scroll Study"
      className="relative border-t border-[#141311]/12 bg-[#EFE9DF] text-[#141311]"
    >
      {/* Desktop Sticky Scroll Runway */}
      <div className="hidden lg:block min-h-[160vh]">
        <div className="sticky top-16 h-[calc(100vh-4rem)] flex items-center">
          <div className="mx-auto w-full max-w-[1440px] px-12">
            <div className="grid grid-cols-12 gap-12 items-center">
              {/* Left: Real Three.js 3D Depth & Shawl Stage */}
              <div className="col-span-6">
                <div className="relative mx-auto max-w-[490px] border border-[#141311]/15 bg-[#FAF7F2] p-3 shadow-sm">
                  <div className="relative aspect-[3/4] max-h-[68vh] w-full overflow-hidden">
                    <LivingSilhouetteCanvas
                      scrollProgress={scrollProgress}
                      scrollVelocity={scrollVelocity}
                      lightMood={lightMood}
                      onTelemetry={setYawDeg}
                    />
                  </div>

                  {/* Telemetry & Light Strip */}
                  <div className="mt-3 flex items-center justify-between border-t border-[#141311]/12 pt-2.5 px-1 text-[10px] uppercase tracking-[0.2em] text-[#6B655C]">
                    <span className="font-num">
                      3D WebGL Stage · Yaw {yawDeg >= 0 ? `+${yawDeg}` : yawDeg}°
                    </span>
                    <span className="font-num">
                      Scroll {Math.round(scrollProgress * 100)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Synchronized Editorial Narrative & Studio Light Controls */}
              <div className="col-span-5 col-start-8 space-y-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B655C] mb-3">
                    <span className="font-num">02</span> / 3D Silhouette &amp; Drape
                  </p>
                  <h2 className="font-serif font-light text-4xl xl:text-5xl leading-[1.03] text-[#141311]">
                    Shalwar Kameez &amp; Shawl <span className="italic">in motion.</span>
                  </h2>
                </div>

                {/* Studio Lighting Switcher */}
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B655C] mb-2.5">
                    Studio Lighting
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {LIGHT_MOODS.map((m) => {
                      const active = m.id === lightMood;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setLightMood(m.id)}
                          className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#141311] bg-[#141311] text-[#F7F3EC]'
                              : 'border-[#141311]/20 bg-[#FAF7F2] text-[#141311]/80 hover:border-[#141311]'
                          }`}
                        >
                          {m.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Scroll-Synced Narrative Chapter */}
                <div className="border-t border-b border-[#141311]/12 py-6 space-y-4">
                  <div className="flex items-center gap-3">
                    {PHASES.map((p, idx) => (
                      <span
                        key={p.roman}
                        className={`text-[10px] uppercase tracking-[0.2em] transition-colors ${
                          idx === activePhaseIdx
                            ? 'text-[#141311] font-medium'
                            : 'text-[#6B655C]/50'
                        }`}
                      >
                        {p.roman} · {p.label}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-serif italic text-3xl text-[#141311]">
                    {activePhase.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#141311]/85">
                    {activePhase.body}
                  </p>

                  {/* Hairline Scroll Progress Meter */}
                  <div className="pt-2">
                    <div className="h-[1px] w-full bg-[#141311]/15 overflow-hidden">
                      <div
                        className="h-full bg-[#3B4737] transition-transform duration-150 ease-out origin-left"
                        style={{ transform: `scaleX(${Math.max(0.06, scrollProgress)})` }}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <ArrowLink
                    to="/product/al-noor-giza-ivory-cotton"
                    label="Inspect Featured Cloth"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Compact Scroll Stage */}
      <div className="lg:hidden px-4 sm:px-8 py-14 space-y-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B655C] mb-2">
            <span className="font-num">02</span> / 3D Silhouette &amp; Drape
          </p>
          <h2 className="font-serif font-light text-4xl leading-[1.03] text-[#141311]">
            Shalwar Kameez &amp; Shawl <span className="italic">in motion.</span>
          </h2>
        </div>

        <div className="border border-[#141311]/15 bg-[#FAF7F2] p-2.5">
          <div className="aspect-[3/4] w-full overflow-hidden">
            <LivingSilhouetteCanvas
              scrollProgress={scrollProgress}
              scrollVelocity={scrollVelocity}
              lightMood={lightMood}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#6B655C]">
            <span>Interactive 3D Stage</span>
            <span className="font-num">{Math.round(scrollProgress * 100)}%</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {LIGHT_MOODS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setLightMood(m.id)}
              className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] border ${
                m.id === lightMood
                  ? 'border-[#141311] bg-[#141311] text-[#F7F3EC]'
                  : 'border-[#141311]/20 bg-[#FAF7F2] text-[#141311]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <p className="text-sm leading-relaxed text-[#141311]/85">{activePhase.body}</p>
        <ArrowLink to="/product/al-noor-giza-ivory-cotton" label="Inspect Featured Cloth" />
      </div>
    </section>
  );
};
