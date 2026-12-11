import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export type LightMood = 'morning' | 'golden' | 'velvet';

interface LivingSilhouetteCanvasProps {
  scrollProgress: number;
  scrollVelocity: number;
  lightMood: LightMood;
  onTelemetry?: (yawDeg: number) => void;
}

const LIGHT_MOOD_SETTINGS: Record<
  LightMood,
  { color: string; intensity: number; ambient: number }
> = {
  morning: { color: '#FFFBF2', intensity: 0.22, ambient: 1.0 },
  golden: { color: '#F5D29A', intensity: 0.34, ambient: 0.96 },
  velvet: { color: '#9F8C7A', intensity: 0.28, ambient: 0.86 },
};

const VERTEX_SHADER = /* glsl */ `
  uniform sampler2D uDepthMap;
  uniform sampler2D uShawlMask;
  uniform float uTime;
  uniform float uScroll;
  uniform float uVelocity;
  uniform float uMotionScale;

  varying vec2 vUv;
  varying float vDepth;
  varying float vShawl;

  void main() {
    vUv = uv;
    float depth = texture2D(uDepthMap, uv).r;
    float shawl = texture2D(uShawlMask, uv).r;
    vDepth = depth;
    vShawl = shawl;

    vec3 pos = position;

    // Sculpted 3D depth relief (foreground shawl floats physically ahead of torso & wall)
    pos.z += (depth - 0.32) * 0.48;

    // Silky multi-harmonic cloth sway exclusively along the hanging shawl folds
    float scrollPhase = uScroll * 8.5;
    float swayPrimary = sin(uv.y * 6.5 - uTime * 1.45 - scrollPhase);
    float swaySecondary = cos(uv.x * 9.0 + uv.y * 4.0 + uTime * 1.9 - scrollPhase * 0.65);
    float impulse = clamp(uVelocity * 0.08, -0.14, 0.14);

    float waveZ = (swayPrimary * 0.048 + swaySecondary * 0.022 + impulse) * shawl * uMotionScale;
    float waveX = (swayPrimary * 0.024 + impulse * 0.35) * shawl * uMotionScale;

    pos.z += waveZ;
    pos.x += waveX;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uColorMap;
  uniform sampler2D uDepthMap;
  uniform sampler2D uShawlMask;
  uniform vec2 uParallax;
  uniform vec3 uLightColor;
  uniform float uLightIntensity;
  uniform float uAmbient;
  uniform float uScroll;
  uniform float uTime;

  varying vec2 vUv;
  varying float vDepth;
  varying float vShawl;

  void main() {
    // Subtle depth parallax offset for realistic 3D perspective shift
    vec2 displacedUv = clamp(vUv + (vDepth - 0.5) * uParallax, 0.002, 0.998);
    vec4 tex = texture2D(uColorMap, displacedUv);

    // Estimate surface normal from depth gradient so directional light sweeps across folds
    vec2 texel = vec2(1.0 / 900.0, 1.0 / 1200.0) * 3.0;
    float dL = texture2D(uDepthMap, clamp(displacedUv - vec2(texel.x, 0.0), 0.0, 1.0)).r;
    float dR = texture2D(uDepthMap, clamp(displacedUv + vec2(texel.x, 0.0), 0.0, 1.0)).r;
    float dD = texture2D(uDepthMap, clamp(displacedUv - vec2(0.0, texel.y), 0.0, 1.0)).r;
    float dU = texture2D(uDepthMap, clamp(displacedUv + vec2(0.0, texel.y), 0.0, 1.0)).r;

    vec3 normal = normalize(vec3((dL - dR) * 2.4, (dD - dU) * 2.4, 1.0));

    // Rotating studio key light synced with scroll
    float angle = mix(-0.75, 0.75, uScroll) + sin(uTime * 0.35) * 0.08;
    vec3 lightDir = normalize(vec3(sin(angle), 0.42, cos(angle)));
    float diff = max(dot(normal, lightDir), 0.0);

    // Subtle fabric highlight sheen boosted slightly along the shawl folds
    float sheen = pow(diff, 2.2) * uLightIntensity * (0.6 + 0.55 * vShawl);
    vec3 lit = tex.rgb * uAmbient + uLightColor * sheen;

    // Restrained studio edge vignette
    float dist = distance(vUv, vec2(0.5, 0.48));
    float vignette = smoothstep(0.95, 0.32, dist);
    lit *= mix(0.88, 1.0, vignette);

    gl_FragColor = vec4(lit, tex.a);
  }
`;

export const LivingSilhouetteCanvas: React.FC<LivingSilhouetteCanvasProps> = ({
  scrollProgress,
  scrollVelocity,
  lightMood,
  onTelemetry,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const propsRef = useRef({ scrollProgress, scrollVelocity, lightMood, onTelemetry });
  propsRef.current = { scrollProgress, scrollVelocity, lightMood, onTelemetry };

  const pointerTargetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 3 / 4, 0.1, 30);
    camera.position.set(0, 0, 5.45);

    const loader = new THREE.TextureLoader();
    const colorMap = loader.load('/images/hero-mobile.jpg');
    colorMap.colorSpace = THREE.SRGBColorSpace;
    colorMap.minFilter = THREE.LinearFilter;
    colorMap.magFilter = THREE.LinearFilter;

    const depthMap = loader.load('/images/model-3d-depth.png');
    depthMap.minFilter = THREE.LinearFilter;
    depthMap.magFilter = THREE.LinearFilter;

    const shawlMask = loader.load('/images/model-3d-shawl-mask.png');
    shawlMask.minFilter = THREE.LinearFilter;
    shawlMask.magFilter = THREE.LinearFilter;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const initialMood = LIGHT_MOOD_SETTINGS[propsRef.current.lightMood];

    const uniforms = {
      uColorMap: { value: colorMap },
      uDepthMap: { value: depthMap },
      uShawlMask: { value: shawlMask },
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uVelocity: { value: 0 },
      uMotionScale: { value: reducedMotion ? 0.25 : 1.0 },
      uParallax: { value: new THREE.Vector2(0, 0) },
      uLightColor: { value: new THREE.Color(initialMood.color) },
      uLightIntensity: { value: initialMood.intensity },
      uAmbient: { value: initialMood.ambient },
    };

    const geometry = new THREE.PlaneGeometry(3.0, 4.0, 96, 128);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 800;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    handleResize();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let smoothScroll = propsRef.current.scrollProgress;
    let smoothVelocity = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let lastReportedYaw = 999;

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const { scrollProgress: sp, scrollVelocity: sv, lightMood: lm, onTelemetry: cb } =
        propsRef.current;

      smoothScroll += (sp - smoothScroll) * 0.08;
      smoothVelocity += (sv - smoothVelocity) * 0.1;
      smoothPointerX += (pointerTargetRef.current.x - smoothPointerX) * 0.07;
      smoothPointerY += (pointerTargetRef.current.y - smoothPointerY) * 0.07;

      const moodCfg = LIGHT_MOOD_SETTINGS[lm];
      uniforms.uLightColor.value.lerp(new THREE.Color(moodCfg.color), 0.08);
      uniforms.uLightIntensity.value += (moodCfg.intensity - uniforms.uLightIntensity.value) * 0.08;
      uniforms.uAmbient.value += (moodCfg.ambient - uniforms.uAmbient.value) * 0.08;

      uniforms.uTime.value = elapsed;
      uniforms.uScroll.value = smoothScroll;
      uniforms.uVelocity.value = smoothVelocity;

      // Scroll-driven 3D rotation & subtle cursor tilt
      const motionMult = reducedMotion ? 0.35 : 1.0;
      const scrollYaw = (smoothScroll - 0.5) * 0.38 * motionMult;
      const pointerYaw = smoothPointerX * 0.09 * motionMult;
      const totalYaw = scrollYaw + pointerYaw;

      mesh.rotation.y = totalYaw;
      mesh.rotation.x = (smoothPointerY * -0.05 + (smoothScroll - 0.5) * -0.05) * motionMult;

      // Gentle camera dolly zoom as user progresses through the scroll runway
      camera.position.z = 5.55 - smoothScroll * 0.52 * motionMult;
      camera.position.x = smoothPointerX * 0.08 * motionMult;
      camera.position.y = -smoothPointerY * 0.06 * motionMult;
      camera.lookAt(0, 0, 0.1);

      uniforms.uParallax.value.set(
        (-totalYaw * 0.085) * motionMult,
        (mesh.rotation.x * 0.06) * motionMult
      );

      if (cb) {
        const deg = Math.round(THREE.MathUtils.radToDeg(totalYaw) * 10) / 10;
        if (Math.abs(deg - lastReportedYaw) >= 0.2) {
          lastReportedYaw = deg;
          cb(deg);
        }
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      colorMap.dispose();
      depthMap.dispose();
      shawlMask.dispose();
      renderer.dispose();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerTargetRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerTargetRef.current = { x: 0, y: 0 };
  };

  if (webglFailed) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#EFE9DF]">
        <img
          src="/images/hero-mobile.jpg"
          alt="SIMZ Pakistani Shalwar Kameez and draped shawl"
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive 3D Shalwar Kameez and Shawl silhouette"
      className="relative h-full w-full overflow-hidden bg-[#EFE9DF] cursor-grab active:cursor-grabbing"
    />
  );
};
