import { useEffect, useState } from 'react';

export default function SpotlightCard({
  children,
  className = '',
  as: Component = 'div',
  onPointerMove,
  ...rest
}) {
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

  const handlePointerMove = (event) => {
    onPointerMove?.(event);
    if (!isFinePointer || event.pointerType === 'touch') return;

    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  };

  return (
    <Component
      {...rest}
      onPointerMove={isFinePointer ? handlePointerMove : onPointerMove}
      className={`group relative overflow-hidden rounded-2xl border border-[#262626] bg-[#141414] transition-colors duration-300 hover:border-[#3F3F46] ${className}`}
    >
      <div
        aria-hidden="true"
        className="spotlight-overlay pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {children}
    </Component>
  );
}
