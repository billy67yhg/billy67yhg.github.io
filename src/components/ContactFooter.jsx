import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Gamepad2, Github, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const SOCIAL_ICONS = {
  github: Github,
  roblox: Gamepad2,
};

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    if (previousFocus && typeof previousFocus.focus === 'function') {
      previousFocus.focus({ preventScroll: true });
    }
  }
}

export default function ContactFooter({ onShowToast }) {
  const { personal, socials } = portfolioData;
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const handleCopyEmail = async () => {
    const email = personal.email;
    let ok = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        ok = true;
      } else {
        ok = legacyCopy(email);
      }
    } catch {
      ok = legacyCopy(email);
    }

    if (ok) {
      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
      onShowToast?.('Email copied to clipboard');
    } else {
      onShowToast?.('Could not copy email');
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-12 sm:pt-24 sm:pb-16 border-t border-[#262626] scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-10"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8C8C8C]">
            Get In Touch
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F5F5F5] leading-[1.1]"
          >
            Let&apos;s Build Something Together.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
            Open to software engineering internships, Android/Web product builds, and interactive 3D collaborations.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full bg-[#FFFFFF] hover:bg-[#E5E5E5] text-sm font-medium text-[#0A0A0A] transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
            </button>

            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full border border-[#262626] hover:border-[#3F3F46] bg-[#141414] hover:bg-[#1C1C1C] text-sm font-mono text-[#F5F5F5] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#A3A3A3]" aria-hidden="true" />
              <span>{personal.email}</span>
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5" aria-label="Social links">
          {socials.map((social) => {
            const Icon = SOCIAL_ICONS[social.id] || Github;
            const hasUrl = Boolean(social.url?.trim());
            const sharedClasses =
              'inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-full border border-[#262626] hover:border-[#3F3F46] bg-[#141414] hover:bg-[#1C1C1C] text-sm text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors cursor-pointer';

            if (hasUrl) {
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={sharedClasses}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{social.label}</span>
                </a>
              );
            }

            return (
              <button
                key={social.id}
                type="button"
                onClick={() => onShowToast?.(`${social.label} link will be added soon`)}
                className={sharedClasses}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{social.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <div className="mt-14 pt-6 border-t border-[#262626] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#8C8C8C]">
        <p>
          &copy; {personal.copyrightYear} {personal.name}. All rights reserved.
        </p>
        <p className="font-mono">{personal.handle}</p>
      </div>
    </footer>
  );
}
