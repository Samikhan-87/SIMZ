import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

interface PoseAsset {
  src: string;
  alt: string;
}

const CHARACTER_POSES: PoseAsset[] = [
  {
    src: '/images/character/pose-1-wrapped.png',
    alt: 'SIMZ character guide wearing cream shalwar kameez with draped fringed shawl',
  },
  {
    src: '/images/character/pose-2-crossed.png',
    alt: 'SIMZ character guide in confident crossed-arms stance',
  },
  {
    src: '/images/character/pose-3-gesturing.png',
    alt: 'SIMZ character guide presenting the fringed shawl',
  },
  {
    src: '/images/character/pose-4-welcoming.png',
    alt: 'SIMZ character guide in open-arms welcoming stance',
  },
];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Computes normalized cross-fade weights [w0, w1, w2, w3] across overall
 * page scroll progress (0 -> 1) with wide smoothstep overlaps so poses
 * dissolve organically with zero abrupt jumps.
 */
function computePoseWeights(p: number): [number, number, number, number] {
  const t12 = smoothstep(0.16, 0.30, p);
  const t23 = smoothstep(0.45, 0.59, p);
  const t34 = smoothstep(0.75, 0.89, p);

  const w0 = 1 - t12;
  const w1 = t12 * (1 - t23);
  const w2 = t23 * (1 - t34);
  const w3 = t34;

  return [w0, w1, w2, w3];
}

export const ScrollCharacterGuide: React.FC = () => {
  const { pathname } = useLocation();
  const {
    isCartOpen,
    isWishlistOpen,
    isSearchOpen,
    isAccountOpen,
    isMobileMenuOpen,
    quickViewProduct,
  } = useStore();

  const stageRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const poseRefs = useRef<(HTMLImageElement | null)[]>([]);

  const anyOverlayOpen =
    isCartOpen ||
    isWishlistOpen ||
    isSearchOpen ||
    isAccountOpen ||
    isMobileMenuOpen ||
    quickViewProduct !== null;

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
    };
    motionQuery.addEventListener('change', onMotionChange);

    let smoothProgress = 0;
    let lastTargetProgress = 0;
    let smoothVelocity = 0;
    let prevTime = performance.now();
    let rafId = 0;

    const getScrollProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return clamp01(window.scrollY / maxScroll);
    };

    // Initialize immediately at current scroll position
    smoothProgress = getScrollProgress();
    lastTargetProgress = smoothProgress;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;

      const targetProgress = getScrollProgress();
      const rawVel = (targetProgress - lastTargetProgress) / dt;
      lastTargetProgress = targetProgress;

      // Frame-rate-independent exponential damping for weighty, fluid motion
      const progressAlpha = 1 - Math.exp(-7.5 * dt);
      const velAlpha = 1 - Math.exp(-10 * dt);

      smoothProgress = lerp(smoothProgress, targetProgress, progressAlpha);
      smoothVelocity = lerp(smoothVelocity, rawVel, velAlpha);

      // 1. Update sequential pose opacities & subtle depth scale cross-fade
      const weights = computePoseWeights(smoothProgress);
      for (let i = 0; i < 4; i++) {
        const img = poseRefs.current[i];
        if (!img) continue;
        const w = weights[i];
        img.style.opacity = w.toFixed(4);
        const depthScale = 0.965 + 0.035 * w;
        img.style.transform = `scale(${depthScale.toFixed(4)})`;
      }

      // 2. Responsive positioning, horizontal margin weaving & 2.5D/3D transforms
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isDesktop = vw >= 1024;
      const isTablet = vw >= 640 && vw < 1024;

      if (reducedMotion) {
        const charW = isDesktop ? Math.min(200, Math.max(150, vw * 0.13)) : isTablet ? 128 : 92;
        const charH = charW * (4 / 3);
        const x = vw - charW - (isDesktop ? 24 : 8);
        const y = vh - charH - (isDesktop ? 76 : 72);
        stageEl.style.width = `${charW.toFixed(1)}px`;
        stageEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        if (shadowRef.current) {
          shadowRef.current.style.opacity = '0.22';
        }
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      if (isDesktop) {
        // Clamp character width neatly into outer margins so center 1440px content stays clear
        const charW = Math.min(220, Math.max(155, vw * 0.132));
        const charH = charW * (4 / 3);
        const edgePad = Math.max(12, Math.min(32, vw * 0.018));

        const rightX = vw - charW - edgePad;
        const leftX = edgePad;

        // Smooth piecewise horizontal choreography across the 4 scroll stages:
        // Stage 1 (Hero): Right outer margin
        // Stage 2 (Upper-Mid): Glides smoothly to Left outer margin
        // Stage 3 (Mid-Lower): Glides smoothly to Right outer margin
        // Stage 4 (Footer): Settles on Left outer margin above footer links
        const goLeft1 = smoothstep(0.14, 0.34, smoothProgress);
        const goRight2 = smoothstep(0.44, 0.64, smoothProgress);
        const goLeft3 = smoothstep(0.76, 0.94, smoothProgress);

        let x = lerp(rightX, leftX, goLeft1);
        x = lerp(x, rightX, goRight2);
        x = lerp(x, leftX, goLeft3);

        // Gentle vertical parallax arc + subtle natural breathing float
        const baseTop = vh * 0.54 - charH * 0.45;
        const parallaxY =
          Math.sin(smoothProgress * Math.PI * 2) * (vh * 0.045) -
          smoothProgress * (vh * 0.03);
        const breathY = Math.sin(now * 0.0017) * 4.5;
        const y = Math.min(vh - charH - 74, Math.max(88, baseTop + parallaxY + breathY));

        // 2.5D/3D turn & tilt: character turns slightly inward toward page content as he weaves sides
        const sideFactor = ((x - leftX) / Math.max(1, rightX - leftX)) * 2 - 1; // -1 left, +1 right
        const yawDeg = -sideFactor * 14 + Math.sin(smoothProgress * Math.PI * 4) * 3.5;
        const velLeanDeg = Math.max(-4.5, Math.min(4.5, smoothVelocity * 11));
        const pitchDeg = Math.cos(smoothProgress * Math.PI * 2) * 2.5;

        stageEl.style.width = `${charW.toFixed(1)}px`;
        stageEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, 0) rotateY(${yawDeg.toFixed(2)}deg) rotateX(${pitchDeg.toFixed(
          2
        )}deg) rotateZ(${velLeanDeg.toFixed(2)}deg)`;

        if (shadowRef.current) {
          const shadowScale = 0.96 - (breathY / 4.5) * 0.05;
          shadowRef.current.style.opacity = '0.26';
          shadowRef.current.style.transform = `scale(${shadowScale.toFixed(3)}, 1)`;
        }
      } else {
        // Tablet & Mobile: neatly scaled down and docked at lower-right above WhatsApp Desk
        const charW = isTablet ? 128 : 92;
        const charH = charW * (4 / 3);
        const x = vw - charW - (isTablet ? 14 : 6);
        const breathY = Math.sin(now * 0.0017) * 2.5;
        const parallaxY = -smoothProgress * (isTablet ? 28 : 18);
        const y = vh - charH - (isTablet ? 76 : 70) + parallaxY + breathY;

        const yawDeg = -8 + Math.sin(smoothProgress * Math.PI * 2) * 6;
        const tiltDeg = Math.max(-3, Math.min(3, smoothVelocity * 8));

        stageEl.style.width = `${charW}px`;
        stageEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, 0) rotateY(${yawDeg.toFixed(2)}deg) rotateZ(${tiltDeg.toFixed(2)}deg)`;

        if (shadowRef.current) {
          shadowRef.current.style.opacity = '0.20';
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-30 overflow-hidden transition-opacity duration-300 ${
        anyOverlayOpen ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ perspective: '1100px' }}
    >
      <div
        ref={stageRef}
        className="absolute left-0 top-0 aspect-[3/4] will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Subtle grounding shadow beneath sandals */}
        <div
          ref={shadowRef}
          className="absolute bottom-[1.5%] left-[18%] right-[18%] h-[6%] rounded-full bg-[#141311] blur-md transition-opacity"
        />

        {/* Preloaded stacked transparent poses for seamless zero-jump cross-fading */}
        {CHARACTER_POSES.map((pose, idx) => (
          <img
            key={pose.src}
            ref={(el) => {
              poseRefs.current[idx] = el;
            }}
            src={pose.src}
            alt={pose.alt}
            loading="eager"
            decoding="async"
            draggable={false}
            style={{
              opacity: idx === 0 ? 1 : 0,
              filter: 'drop-shadow(0 16px 24px rgba(20, 19, 17, 0.14))',
            }}
            className="absolute inset-0 h-full w-full select-none object-contain will-change-[opacity,transform]"
          />
        ))}
      </div>
    </div>
  );
};

