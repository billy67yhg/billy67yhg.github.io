import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

function getDocumentOffsetTop(element) {
  let offsetTop = 0;
  let node = element;
  while (node) {
    offsetTop += node.offsetTop;
    node = node.offsetParent;
  }
  return offsetTop;
}

export default function Navbar() {
  const { personal, navLinks } = portfolioData;
  const [activeId, setActiveId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleButtonRef = useRef(null);
  const firstMobileLinkRef = useRef(null);
  const wasOpenRef = useRef(false);

  // Deterministic offsetTop + bottom-of-page scroll-spy
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let rafId = null;

    const updateActiveSection = () => {
      const scrollY = window.scrollY;

      if (
        scrollY > 0 &&
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40
      ) {
        setActiveId((prev) => (prev === 'contact' ? prev : 'contact'));
        return;
      }

      const activationOffset = Math.min(
        220,
        Math.max(120, Math.round(window.innerHeight * 0.25))
      );
      const triggerY = scrollY + activationOffset;

      let current = null;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && getDocumentOffsetTop(el) <= triggerY) {
          current = link.id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateActiveSection();
      });
    };

    updateActiveSection();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(document.body);
    }

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
    };
  }, [navLinks]);

  // Mobile drawer focus management & ESC dismissal
  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      const frame = requestAnimationFrame(() => {
        firstMobileLinkRef.current?.focus();
      });

      const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          setMobileOpen(false);
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        cancelAnimationFrame(frame);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleButtonRef.current?.focus({ preventScroll: true });
    }

    return undefined;
  }, [mobileOpen]);

  const handleMobileLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#262626] bg-[#0A0A0A]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        {/* Brand Block — no colored dot next to handle */}
        <a
          href="#"
          className="flex min-w-0 flex-col leading-tight rounded-sm"
        >
          <span className="truncate text-xs font-bold tracking-[0.06em] text-[#F5F5F5] uppercase sm:text-sm">
            {personal.name}
          </span>
          <span className="truncate font-mono text-xs text-[#8C8C8C]">
            {personal.handle}
          </span>
        </a>

        {/* Center Status Pill (Desktop) */}
        <div className="hidden shrink-0 items-center gap-2 rounded-full border border-[#262626] bg-[#141414] px-3.5 py-1.5 text-xs font-medium whitespace-nowrap text-[#A3A3A3] lg:inline-flex">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
          </span>
          <span>{personal.availability}</span>
        </div>

        {/* Right Primary Navigation + CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex lg:gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                    isActive
                      ? 'border-[#262626] bg-[#141414] font-medium text-[#F5F5F5]'
                      : 'border-transparent text-[#A3A3A3] hover:text-[#F5F5F5]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            <MagneticButton
              as="a"
              href="#contact"
              className="group ml-2 inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] px-4 py-2 text-sm font-semibold whitespace-nowrap text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </MagneticButton>
          </nav>

          {/* Mobile Hamburger Toggle */}
          <button
            ref={toggleButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#262626] bg-[#141414] text-[#F5F5F5] transition-colors hover:border-[#3F3F46] hover:bg-[#1C1C1C] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Navigation Drawer (GPU transform + opacity only) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full right-0 left-0 border-b border-[#262626] bg-[#0A0A0A]/95 px-4 pt-3 pb-5 shadow-2xl backdrop-blur-md md:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col gap-1.5">
              {navLinks.map((link, index) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    ref={index === 0 ? firstMobileLinkRef : undefined}
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={handleMobileLinkClick}
                    className={`flex min-h-11 items-center justify-between rounded-xl border px-4 py-2.5 text-sm transition-colors ${
                      isActive
                        ? 'border-[#262626] bg-[#141414] font-medium text-[#F5F5F5]'
                        : 'border-transparent text-[#A3A3A3] hover:bg-[#141414]/60 hover:text-[#F5F5F5]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-[#8C8C8C]">
                      0{index + 1}
                    </span>
                  </a>
                );
              })}

              <div className="mt-3 flex flex-col gap-3 border-t border-[#262626] pt-3">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#262626] bg-[#141414] px-3 py-1.5 text-xs font-medium text-[#A3A3A3]">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
                  </span>
                  <span>{personal.availability}</span>
                </div>

                <a
                  href="#contact"
                  onClick={handleMobileLinkClick}
                  className="group inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
