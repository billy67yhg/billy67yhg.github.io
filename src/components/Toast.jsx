import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function Toast({ toast }) {
  const normalized =
    typeof toast === 'string'
      ? { id: 0, message: toast }
      : toast && typeof toast === 'object'
        ? toast
        : null;

  const hasMessage = Boolean(normalized && normalized.message);
  const displayMessage = hasMessage
    ? normalized.id % 2 === 1
      ? `${normalized.message}\u00A0`
      : normalized.message
    : '';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 sm:right-6 sm:left-auto sm:translate-x-0"
    >
      <AnimatePresence mode="wait">
        {hasMessage && (
          <motion.div
            key={normalized.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-full border border-[#262626] bg-[#141414]/95 px-4 py-2.5 text-sm font-medium whitespace-nowrap text-[#F5F5F5] shadow-2xl backdrop-blur-md"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5] text-[#0A0A0A]">
              <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
            </span>
            <span className="truncate">{displayMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
