import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export default function MagneticButton({
  children,
  className = '',
  as = 'button',
  strength = 5,
  style,
  onPointerMove,
  onPointerLeave,
  type,
  ...rest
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

  const isMagneticActive = isFinePointer && !shouldReduceMotion;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.5 });

  const handlePointerMove = (event) => {
    onPointerMove?.(event);
    if (!isMagneticActive || event.pointerType === 'touch') return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const relX = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
    const relY = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));

    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handlePointerLeave = (event) => {
    onPointerLeave?.(event);
    if (!isMagneticActive || event.pointerType === 'touch') return;

    x.set(0);
    y.set(0);
  };

  const MotionTag = as === 'a' ? motion.a : motion.button;

  return (
    <MotionTag
      {...rest}
      type={as === 'button' ? type ?? 'button' : undefined}
      onPointerMove={isMagneticActive ? handlePointerMove : onPointerMove}
      onPointerLeave={isMagneticActive ? handlePointerLeave : onPointerLeave}
      style={isMagneticActive ? { x: springX, y: springY, ...style } : style}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
