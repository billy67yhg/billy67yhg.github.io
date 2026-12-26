import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Info, X } from 'lucide-react';

export default function ProjectModal({ project, onClose, returnFocusRef }) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (project) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const focusTimer = requestAnimationFrame(() => {
        if (closeButtonRef.current) {
          closeButtonRef.current.focus({ preventScroll: true });
        } else {
          panelRef.current?.focus({ preventScroll: true });
        }
      });

      return () => {
        cancelAnimationFrame(focusTimer);
        document.body.style.overflow = previousOverflow;
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const target = returnFocusRef?.current;
      if (target && typeof target.focus === 'function') {
        requestAnimationFrame(() => {
          target.focus({ preventScroll: true });
        });
      }
    }
  }, [project, returnFocusRef]);

  useEffect(() => {
    if (!project) return;

    const getFocusableElements = () => {
      if (!panelRef.current) return [];
      const selector =
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
      return Array.from(panelRef.current.querySelectorAll(selector)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement
      );
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        const focusables = getFocusableElements();
        if (focusables.length === 0) {
          e.preventDefault();
          panelRef.current?.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !panelRef.current?.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !panelRef.current?.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const galleryItems = project
    ? project.gallery?.length
      ? project.gallery
      : [{ src: project.thumbnail, alt: `${project.title} preview` }]
    : [];
  const currentImage = galleryItems[activeImageIdx] || galleryItems[0];

  const hasRepo = Boolean(project?.repoUrl?.trim());
  const hasLive = Boolean(project?.liveUrl?.trim());

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A0A0A]/80 backdrop-blur-md overflow-y-auto overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key={project.id}
            ref={panelRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl border border-[#262626] bg-[#141414] shadow-2xl focus:outline-none"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#141414]/95 backdrop-blur-md border-b border-[#262626]">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#8C8C8C]">
                {project.index} / {project.categoryLabel}
              </p>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#262626] bg-[#0A0A0A] text-[#A3A3A3] hover:text-[#F5F5F5] hover:border-[#3F3F46] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              <div>
                <h2
                  id="modal-project-title"
                  className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F5]"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {currentImage && (
                <div className="space-y-3">
                  <div className="overflow-hidden rounded-xl border border-[#262626] bg-[#0A0A0A] aspect-[16/10]">
                    <img
                      src={currentImage.src}
                      alt={currentImage.alt || `${project.title} preview`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {galleryItems.length > 1 && (
                    <div
                      className="flex flex-wrap gap-2"
                      role="group"
                      aria-label="Project gallery thumbnails"
                    >
                      {galleryItems.map((item, idx) => {
                        const isSelected = idx === activeImageIdx;
                        return (
                          <button
                            key={`${item.src}-${idx}`}
                            type="button"
                            onClick={() => setActiveImageIdx(idx)}
                            aria-pressed={isSelected}
                            aria-label={`View image ${idx + 1} of ${galleryItems.length}`}
                            className={`overflow-hidden rounded-lg border transition-colors w-20 aspect-[16/10] bg-[#0A0A0A] cursor-pointer ${
                              isSelected
                                ? 'border-[#F5F5F5]'
                                : 'border-[#262626] opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={item.src}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7 space-y-5">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#8C8C8C]">
                      Overview / Goal
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                      {project.overview}
                    </p>
                  </div>

                  {project.features?.length > 0 && (
                    <div>
                      <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#8C8C8C]">
                        Key Features
                      </h3>
                      <ul className="mt-2 space-y-2 text-sm text-[#A3A3A3]">
                        {project.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 w-1 h-1 rounded-full bg-[#8C8C8C] shrink-0"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="md:col-span-5 space-y-5">
                  <div className="rounded-xl border border-[#262626] bg-[#0A0A0A]/70 p-4">
                    <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#8C8C8C]">
                      My Role
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#F5F5F5]">
                      {project.role}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#262626] bg-[#0A0A0A]/70 p-4">
                    <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#8C8C8C]">
                      Tech Stack
                    </h3>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="font-mono text-xs text-[#A3A3A3] bg-[#141414] border border-[#262626] rounded-md px-2.5 py-1"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {project.editableNote && (
                <div className="flex items-start gap-2.5 rounded-xl border border-[#262626] bg-[#0A0A0A]/70 px-4 py-3 text-xs text-[#8C8C8C]">
                  <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#A3A3A3]" aria-hidden="true" />
                  <p className="leading-relaxed">{project.editableNote}</p>
                </div>
              )}

              {(hasRepo || hasLive) && (
                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#262626]">
                  {hasRepo && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#262626] hover:border-[#3F3F46] bg-[#0A0A0A] hover:bg-[#1C1C1C] text-sm font-medium text-[#F5F5F5] transition-colors"
                    >
                      <FolderGit2 className="w-4 h-4" aria-hidden="true" />
                      <span>Repository</span>
                    </a>
                  )}

                  {hasLive && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFFFFF] hover:bg-[#E5E5E5] text-sm font-medium text-[#0A0A0A] transition-colors"
                    >
                      <span>Live Demo / Experience</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
