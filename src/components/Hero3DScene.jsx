import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const DEFAULT_ROT_X = 0.25;
const DEFAULT_ROT_Y = 0.55;
const HALO_POINT_COUNT = 72;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function disposeSceneResources(scene) {
  scene.traverse((obj) => {
    if (obj.geometry && typeof obj.geometry.dispose === 'function') {
      obj.geometry.dispose();
    }
    if (obj.material) {
      if (Array.isArray(obj.material)) {
        obj.material.forEach((mat) => mat?.dispose?.());
      } else if (typeof obj.material.dispose === 'function') {
        obj.material.dispose();
      }
    }
  });
}

function StaticMonochromeFallback() {
  return (
    <svg
      viewBox="0 0 240 240"
      aria-hidden="true"
      className="h-44 w-44 sm:h-52 sm:w-52 select-none"
      fill="none"
    >
      {/* Tilted orbital ellipses */}
      <ellipse
        cx="120"
        cy="120"
        rx="92"
        ry="34"
        transform="rotate(-24 120 120)"
        stroke="#737373"
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <ellipse
        cx="120"
        cy="120"
        rx="102"
        ry="42"
        transform="rotate(28 120 120)"
        stroke="#52525B"
        strokeOpacity="0.4"
        strokeWidth="1"
        strokeDasharray="3 4"
      />

      {/* Outer silver-grey wireframe cage */}
      <polygon
        points="120,42 184,78 184,162 120,198 56,162 56,78"
        stroke="#A3A3A3"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <line x1="120" y1="42" x2="120" y2="198" stroke="#A3A3A3" strokeOpacity="0.22" strokeWidth="1" />
      <line x1="56" y1="78" x2="184" y2="162" stroke="#A3A3A3" strokeOpacity="0.22" strokeWidth="1" />
      <line x1="184" y1="78" x2="56" y2="162" stroke="#A3A3A3" strokeOpacity="0.22" strokeWidth="1" />

      {/* Inner charcoal metallic obsidian core */}
      <polygon
        points="120,62 168,90 168,150 120,178 72,150 72,90"
        fill="#181818"
        stroke="#A3A3A3"
        strokeOpacity="0.7"
        strokeWidth="1.25"
      />
      <polygon
        points="120,62 152,108 120,124 88,108"
        fill="#222222"
        stroke="#A3A3A3"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <polygon
        points="120,124 152,108 168,150 120,178"
        fill="#141414"
        stroke="#A3A3A3"
        strokeOpacity="0.4"
        strokeWidth="1"
      />
      <polygon
        points="120,124 88,108 72,150 120,178"
        fill="#1B1B1B"
        stroke="#A3A3A3"
        strokeOpacity="0.4"
        strokeWidth="1"
      />
      <line x1="72" y1="90" x2="88" y2="108" stroke="#A3A3A3" strokeOpacity="0.5" strokeWidth="1" />
      <line x1="168" y1="90" x2="152" y2="108" stroke="#A3A3A3" strokeOpacity="0.5" strokeWidth="1" />

      {/* Subtle monochrome coordinate dots */}
      <circle cx="44" cy="64" r="1.5" fill="#D4D4D8" fillOpacity="0.65" />
      <circle cx="198" cy="72" r="1.5" fill="#D4D4D8" fillOpacity="0.55" />
      <circle cx="204" cy="158" r="1.25" fill="#D4D4D8" fillOpacity="0.6" />
      <circle cx="40" cy="166" r="1.25" fill="#D4D4D8" fillOpacity="0.5" />
      <circle cx="120" cy="24" r="1.5" fill="#D4D4D8" fillOpacity="0.65" />
      <circle cx="120" cy="216" r="1.25" fill="#D4D4D8" fillOpacity="0.5" />
    </svg>
  );
}

export default function Hero3DScene({ className = '' }) {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || webglFailed) return undefined;

    if (typeof window === 'undefined' || typeof document === 'undefined') {
      setWebglFailed(true);
      return undefined;
    }

    let isDisposed = false;
    let rafId = 0;
    let lastFrameTime = 0;
    let isInView = typeof IntersectionObserver !== 'function';
    let renderer = null;
    let scene = null;
    let resizeObserver = null;
    let intersectionObserver = null;

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    let prefersReducedMotion = Boolean(motionQuery?.matches);

    const canvas = document.createElement('canvas');
    const glAttrs = { alpha: true, antialias: true, powerPreference: 'high-performance' };

    let gl = null;
    try {
      gl =
        canvas.getContext('webgl2', glAttrs) ||
        canvas.getContext('webgl', glAttrs) ||
        canvas.getContext('experimental-webgl', glAttrs);
    } catch {
      gl = null;
    }

    if (!gl) {
      setWebglFailed(true);
      return undefined;
    }

    try {
      renderer = new THREE.WebGLRenderer({ canvas, context: gl, ...glAttrs });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);

      canvas.style.display = 'block';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.touchAction = 'pan-y';
      canvas.style.cursor = prefersReducedMotion ? 'default' : 'grab';

      const rect = container.getBoundingClientRect();
      const initW = Math.max(1, Math.round(rect.width) || container.clientWidth || 320);
      const initH = Math.max(1, Math.round(rect.height) || container.clientHeight || 320);

      scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, initW / initH, 0.1, 50);
      camera.position.set(0, 0, 5.6);

      // Modular centerpiece: replace this procedural group with GLTFLoader (.glb from Blender) if a custom asset is added later.
      const sculptureGroup = new THREE.Group();
      sculptureGroup.rotation.set(DEFAULT_ROT_X, DEFAULT_ROT_Y, 0);

      // Obsidian Core
      const coreGeometry = new THREE.IcosahedronGeometry(1.05, 1);
      const coreMaterial = new THREE.MeshStandardMaterial({
        color: 0x181818,
        metalness: 0.85,
        roughness: 0.25,
        flatShading: true,
      });
      const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
      sculptureGroup.add(coreMesh);

      // Silver-Grey Wireframe Cage
      const cageGeometry = new THREE.IcosahedronGeometry(1.36, 1);
      const cageMaterial = new THREE.MeshBasicMaterial({
        color: 0xa3a3a3,
        wireframe: true,
        transparent: true,
        opacity: 0.28,
      });
      const cageMesh = new THREE.Mesh(cageGeometry, cageMaterial);
      sculptureGroup.add(cageMesh);

      // Orbital Ring 1
      const ring1Geometry = new THREE.TorusGeometry(1.75, 0.01, 8, 96);
      const ring1Material = new THREE.MeshBasicMaterial({
        color: 0x737373,
        transparent: true,
        opacity: 0.45,
      });
      const ring1 = new THREE.Mesh(ring1Geometry, ring1Material);
      ring1.rotation.set(Math.PI / 3.2, 0.35, 0);
      sculptureGroup.add(ring1);

      // Orbital Ring 2
      const ring2Geometry = new THREE.TorusGeometry(2.05, 0.008, 8, 96);
      const ring2Material = new THREE.MeshBasicMaterial({
        color: 0x52525b,
        transparent: true,
        opacity: 0.3,
      });
      const ring2 = new THREE.Mesh(ring2Geometry, ring2Material);
      ring2.rotation.set(-Math.PI / 4, -0.5, 0.2);
      sculptureGroup.add(ring2);

      // Floating Point-Cloud Halo (72 deterministic Fibonacci sphere vertices)
      const haloPositions = new Float32Array(HALO_POINT_COUNT * 3);
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < HALO_POINT_COUNT; i += 1) {
        const y = 1 - (i / (HALO_POINT_COUNT - 1)) * 2;
        const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;
        const r = 2.1 + (((i * 37) % 19) / 18) * 0.9;
        haloPositions[i * 3] = Math.cos(theta) * radiusAtY * r;
        haloPositions[i * 3 + 1] = y * r;
        haloPositions[i * 3 + 2] = Math.sin(theta) * radiusAtY * r;
      }
      const haloGeometry = new THREE.BufferGeometry();
      haloGeometry.setAttribute('position', new THREE.BufferAttribute(haloPositions, 3));
      const haloMaterial = new THREE.PointsMaterial({
        color: 0xd4d4d8,
        size: 0.032,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.6,
      });
      const halo = new THREE.Points(haloGeometry, haloMaterial);
      sculptureGroup.add(halo);

      scene.add(sculptureGroup);

      // Strict Monochrome Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
      keyLight.position.set(4, 5, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xd4d4d8, 1.5);
      rimLight.position.set(-5, -2, -4);
      scene.add(rimLight);

      const catchLight = new THREE.PointLight(0xe5e5e5, 1.2, 12);
      catchLight.position.set(0, 3.5, 2);
      scene.add(catchLight);

      // Initial synchronous size & render before async observers fire
      renderer.setSize(initW, initH, false);
      renderer.render(scene, camera);
      container.appendChild(canvas);

      // Interaction & animation state
      let baseRotX = DEFAULT_ROT_X;
      let baseRotY = DEFAULT_ROT_Y;
      let orbitX = 0;
      let orbitY = 0;
      let velX = 0;
      let velY = 0;
      let parallaxX = 0;
      let parallaxY = 0;
      let targetParallaxX = 0;
      let targetParallaxY = 0;
      let isDragging = false;
      let activePointerId = null;
      let lastX = 0;
      let lastY = 0;

      const stopLoop = () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        lastFrameTime = 0;
      };

      const tick = (now) => {
        if (isDisposed || !isInView || document.hidden || prefersReducedMotion) {
          rafId = 0;
          lastFrameTime = 0;
          return;
        }

        const dt = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.05) : 1 / 60;
        lastFrameTime = now;
        const step = dt * 60;

        baseRotY += 0.003 * step;

        const parallaxLerp = 1 - Math.pow(1 - 0.08, step);
        parallaxX += (targetParallaxX - parallaxX) * parallaxLerp;
        parallaxY += (targetParallaxY - parallaxY) * parallaxLerp;

        if (!isDragging) {
          orbitY += velY * step;
          orbitX = clamp(orbitX + velX * step, -1.1, 1.1);
          const damping = Math.pow(0.92, step);
          velX *= damping;
          velY *= damping;
          if (Math.abs(velX) < 0.0001) velX = 0;
          if (Math.abs(velY) < 0.0001) velY = 0;
        }

        sculptureGroup.rotation.x = clamp(baseRotX + orbitX + parallaxX, -1.25, 1.25);
        sculptureGroup.rotation.y = baseRotY + orbitY + parallaxY;

        ring1.rotation.z += 0.0012 * step;
        ring2.rotation.z -= 0.0009 * step;
        halo.rotation.y -= 0.0008 * step;

        renderer.render(scene, camera);
        rafId = requestAnimationFrame(tick);
      };

      const syncLoop = () => {
        if (!isDisposed && isInView && !document.hidden && !prefersReducedMotion) {
          if (!rafId) {
            lastFrameTime = 0;
            rafId = requestAnimationFrame(tick);
          }
        } else {
          stopLoop();
        }
      };

      const onPointerDown = (event) => {
        if (prefersReducedMotion) return;
        if (event.pointerType === 'mouse' && event.button !== 0) return;

        isDragging = true;
        activePointerId = event.pointerId;
        lastX = event.clientX;
        lastY = event.clientY;
        velX = 0;
        velY = 0;

        if (event.pointerType !== 'touch') {
          canvas.style.cursor = 'grabbing';
          try {
            canvas.setPointerCapture(event.pointerId);
          } catch {
            // Ignore pointer capture errors on synthetic or detached events
          }
        }
      };

      const onPointerMove = (event) => {
        if (prefersReducedMotion) return;

        if (isDragging && event.pointerId === activePointerId) {
          const dx = event.clientX - lastX;
          const dy = event.clientY - lastY;
          lastX = event.clientX;
          lastY = event.clientY;

          velY = clamp(dx * 0.008, -0.15, 0.15);
          velX = clamp(dy * 0.006, -0.15, 0.15);
          orbitY += velY;
          orbitX = clamp(orbitX + velX, -1.1, 1.1);
          return;
        }

        if (event.pointerType !== 'touch') {
          const bounds = canvas.getBoundingClientRect();
          if (!bounds.width || !bounds.height) return;
          const nx = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
          const ny = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
          targetParallaxY = clamp(nx * 0.22, -0.22, 0.22);
          targetParallaxX = clamp(ny * 0.22, -0.22, 0.22);
        }
      };

      const endDrag = (event) => {
        if (!isDragging || event.pointerId !== activePointerId) return;
        isDragging = false;
        activePointerId = null;

        if (event.pointerType !== 'touch') {
          canvas.style.cursor = prefersReducedMotion ? 'default' : 'grab';
          try {
            if (canvas.hasPointerCapture?.(event.pointerId)) {
              canvas.releasePointerCapture(event.pointerId);
            }
          } catch {
            // Ignore release errors
          }
        }
      };

      const onPointerLeave = (event) => {
        if (event.pointerType !== 'touch') {
          targetParallaxX = 0;
          targetParallaxY = 0;
        }
      };

      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);
      canvas.addEventListener('pointerleave', onPointerLeave);

      if (typeof ResizeObserver === 'function') {
        resizeObserver = new ResizeObserver((entries) => {
          if (isDisposed) return;
          const entry = entries[0];
          const width = Math.round(entry?.contentRect?.width ?? container.clientWidth);
          const height = Math.round(entry?.contentRect?.height ?? container.clientHeight);
          if (width <= 0 || height <= 0) return;

          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          renderer.setSize(width, height, false);
          if (prefersReducedMotion) {
            renderer.render(scene, camera);
          }
        });
        resizeObserver.observe(container);
      }

      if (typeof IntersectionObserver === 'function') {
        intersectionObserver = new IntersectionObserver(
          (entries) => {
            isInView = Boolean(entries[0]?.isIntersecting);
            syncLoop();
          },
          { threshold: 0.05 },
        );
        intersectionObserver.observe(container);
      }

      const handleVisibilityChange = () => {
        syncLoop();
      };
      document.addEventListener('visibilitychange', handleVisibilityChange);

      const handleMotionChange = (event) => {
        prefersReducedMotion = Boolean(event.matches);
        if (prefersReducedMotion) {
          isDragging = false;
          activePointerId = null;
          velX = 0;
          velY = 0;
          orbitX = 0;
          orbitY = 0;
          parallaxX = 0;
          parallaxY = 0;
          targetParallaxX = 0;
          targetParallaxY = 0;
          baseRotX = DEFAULT_ROT_X;
          baseRotY = DEFAULT_ROT_Y;
          canvas.style.cursor = 'default';
          sculptureGroup.rotation.set(DEFAULT_ROT_X, DEFAULT_ROT_Y, 0);
          syncLoop();
          renderer.render(scene, camera);
        } else {
          canvas.style.cursor = 'grab';
          syncLoop();
        }
      };

      if (motionQuery) {
        if (typeof motionQuery.addEventListener === 'function') {
          motionQuery.addEventListener('change', handleMotionChange);
        } else {
          motionQuery.addListener(handleMotionChange);
        }
      }

      syncLoop();

      return () => {
        isDisposed = true;
        stopLoop();
        resizeObserver?.disconnect();
        intersectionObserver?.disconnect();
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        if (motionQuery) {
          if (typeof motionQuery.removeEventListener === 'function') {
            motionQuery.removeEventListener('change', handleMotionChange);
          } else {
            motionQuery.removeListener(handleMotionChange);
          }
        }
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerup', endDrag);
        canvas.removeEventListener('pointercancel', endDrag);
        canvas.removeEventListener('pointerleave', onPointerLeave);

        disposeSceneResources(scene);
        renderer.dispose();
        if (canvas.parentNode === container) {
          container.removeChild(canvas);
        }
      };
    } catch {
      if (scene) {
        disposeSceneResources(scene);
      }
      if (renderer) {
        try {
          renderer.dispose();
        } catch {
          // Ignore disposal errors on failed initialization
        }
      }
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
      setWebglFailed(true);
      return undefined;
    }
  }, [webglFailed]);

  return (
    <div
      ref={containerRef}
      className={`relative flex h-full w-full items-center justify-center select-none ${className}`}
      style={{ touchAction: 'pan-y' }}
      role="img"
      aria-label="Interactive monochrome 3D geometric sculpture"
    >
      {webglFailed ? <StaticMonochromeFallback /> : null}
    </div>
  );
}
