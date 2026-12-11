import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const MODEL_URL = '/models/simz-character.glb';

/**
 * Global scroll-following 3D character overlay stage.
 * Automatically activates when /public/models/simz-character.glb is present,
 * rendering a full-viewport WebGL Three.js canvas that moves the 3D character
 * smoothly from the Hero across sections on scroll.
 */
export const ScrollCharacterOverlay: React.FC = () => {
  const { pathname } = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const [modelAvailable, setModelAvailable] = useState(false);

  const isHome = pathname === '/';

  useEffect(() => {
    if (!isHome) return;
    let cancelled = false;

    fetch(MODEL_URL, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const ctype = res.headers.get('content-type') ?? '';
        // Ensure Vite SPA fallback HTML is not mistaken for a .glb binary
        if (res.ok && !ctype.includes('text/html')) {
          setModelAvailable(true);
        } else {
          setModelAvailable(false);
        }
      })
      .catch(() => {
        if (!cancelled) setModelAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isHome]);

  useEffect(() => {
    if (!isHome || !modelAvailable || !containerRef.current) return;
    const container = containerRef.current;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(
      34,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    );
    camera.position.set(0, 0.2, 4.4);

    const keyLight = new THREE.DirectionalLight('#FFF6E8', 2.0);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#EAE0CC', 0.9);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    handleResize();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let rootGroup: THREE.Group | null = null;
    let mixer: THREE.AnimationMixer | null = null;
    let disposed = false;

    const loader = new GLTFLoader();
    loader.load(
      MODEL_URL,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;

        // Normalize height to ~2.15 world units and center ground origin
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const targetHeight = 2.15;
        const scale = size.y > 0 ? targetHeight / size.y : 1;
        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

        const wrapper = new THREE.Group();
        wrapper.add(model);
        scene.add(wrapper);
        rootGroup = wrapper;

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model);
          const action = mixer.clipAction(gltf.animations[0]);
          action.play();
        }
      },
      undefined,
      () => {
        // Silent failure if file cannot be parsed
      }
    );

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let smoothProgress = 0;
    let rafId = 0;

    const animate = () => {
      const delta = clock.getDelta();
      const elapsed = clock.elapsedTime;
      if (mixer) mixer.update(delta);

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const targetProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      smoothProgress += (targetProgress - smoothProgress) * 0.08;

      if (rootGroup) {
        const motionAmp = reducedMotion ? 0.2 : 1.0;
        // Choreography across page: poised right in hero -> glides smoothly center/left -> settles right
        const xTrack = Math.sin(smoothProgress * Math.PI * 2.0 + 0.55) * 0.95 * motionAmp;
        const yTrack =
          -0.08 + Math.sin(elapsed * 1.4) * 0.025 * motionAmp - smoothProgress * 0.12;
        const yawTrack = (smoothProgress * Math.PI * 1.6 - 0.32) * motionAmp;

        rootGroup.position.set(xTrack, yTrack, 0);
        rootGroup.rotation.y = yawTrack;
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      if (mixer) mixer.stopAllAction();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [isHome, modelAvailable]);

  if (!isHome || !modelAvailable) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
};
