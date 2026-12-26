import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 5.5,
  disabled = false,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(pointer: fine)');
    const updatePointer = () => setIsFinePointer(mediaQuery.matches);
    updatePointer();

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', updatePointer);
      return () => mediaQuery.removeEventListener('change', updatePointer);
    }

    mediaQuery.addListener(updatePointer);
    return () => mediaQuery.removeListener(updatePointer);
  }, []);

  const isTiltActive = isFinePointer && !shouldReduceMotion && !disabled;

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const hoverAlpha = useMotionValue(0);

  const smoothX = useSpring(normX, { stiffness: 260, damping: 24, mass: 0.6 });
  const smoothY = useSpring(normY, { stiffness: 260, damping: 24, mass: 0.6 });
  const smoothAlpha = useSpring(hoverAlpha, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const glareBackground = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `radial-gradient(360px circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(255, 255, 255, 0.075), transparent 65%)`,
  );

  useEffect(() => {
    if (!isTiltActive) {
      normX.set(0);
      normY.set(0);
      hoverAlpha.set(0);
    }
  }, [isTiltActive, normX, normY, hoverAlpha]);

  const handlePointerMove = (event) => {
    if (!isTiltActive || event.pointerType === 'touch') return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5));
    const y = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5));

    normX.set(x);
    normY.set(y);
    hoverAlpha.set(1);
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType === 'touch') return;
    normX.set(0);
    normY.set(0);
    hoverAlpha.set(0);
  };

  return (
    <div
      style={isTiltActive ? { perspective: '950px' } : undefined}
      className={className}
    >
      <motion.div
        onPointerMove={isTiltActive ? handlePointerMove : undefined}
        onPointerLeave={isTiltActive ? handlePointerLeave : undefined}
        onPointerCancel={isTiltActive ? handlePointerLeave : undefined}
        style={isTiltActive ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className="relative h-full w-full rounded-2xl"
      >
        {children}
        {isTiltActive ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[inherit]"
          >
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-[inherit]"
              style={{ background: glareBackground, opacity: smoothAlpha }}
            />
          </div>
        ) : null}
      </motion.div>
    </div>
  );
}
