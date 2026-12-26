import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Gamepad2, Github } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import MagneticButton from './MagneticButton';
import SpotlightCard from './SpotlightCard';
import Tilt3DCard from './Tilt3DCard';

const Hero3DScene = lazy(() => import('./Hero3DScene'));

const REVEAL_EASE = [0.22, 1, 0.36, 1];

const SOCIAL_ICONS = {
  github: Github,
  roblox: Gamepad2,
};

const FOCUS_STACK = ['Kotlin', 'Laravel', 'Luau', 'Blender'];

function Hero3DSkeleton() {
  return (
    <div
      className="flex h-full w-full items-center justify-center bg-[#141414]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        className="h-24 w-24 text-[#262626] motion-safe:animate-pulse"
        fill="none"
      >
        <circle
          cx="60"
          cy="60"
          r="46"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle cx="60" cy="60" r="30" stroke="#3F3F46" strokeWidth="1" />
        <polygon
          points="60,38 79,49 79,71 60,82 41,71 41,49"
          stroke="#3F3F46"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export default function Hero({ onShowToast }) {
  const { personal, socials, projects } = portfolioData;

  const headlineLines =
    personal.headline === 'Building Software, Interactive Worlds & Digital Interfaces.'
      ? ['Building Software,', 'Interactive Worlds &', 'Digital Interfaces.']
      : [personal.headline];

  const cleanCv = (personal.cvFile || '').trim().replace(/^\/+/, '');
  const cvHref = cleanCv ? `${import.meta.env.BASE_URL}${cleanCv}` : '';
  const projectCount = String(projects.length).padStart(2, '0');

  return (
    <section className="relative overflow-clip border-b border-[#262626]/70 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
      {/* Architectural Corner Dot Matrices */}
      <div
        aria-hidden="true"
        className="bg-dot-matrix mask-corner-tr pointer-events-none absolute top-0 right-0 h-72 w-72 sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="bg-dot-matrix mask-corner-bl pointer-events-none absolute bottom-0 left-0 h-72 w-72 sm:h-96 sm:w-96"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Left Column: Editorial Intro & Unified CTA/Social Row */}
          <div className="min-w-0 lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: REVEAL_EASE }}
              className="mb-5 font-mono text-xs tracking-[0.16em] text-[#8C8C8C] uppercase"
            >
              {personal.handle} — Software &amp; Interactive Systems
            </motion.p>

            {/* Single Page <h1> with Masked Line Reveal */}
            <h1 className="text-4xl leading-[1.08] font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl lg:text-[2.95rem] xl:text-[3.4rem]">
              {headlineLines.map((line, index) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.08,
                      ease: REVEAL_EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                  {index < headlineLines.length - 1 ? ' ' : ''}
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: REVEAL_EASE }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg"
            >
              {personal.subtitle}
            </motion.p>

            {/* Primary & Secondary CTAs + Inline Monochrome Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease: REVEAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9"
            >
              <MagneticButton
                as="a"
                href="#work"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5]"
              >
                <span>Explore Work</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>

              {cleanCv ? (
                <a
                  href={cvHref}
                  download={cleanCv}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#262626] bg-[#141414] px-6 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#3F3F46] hover:bg-[#1C1C1C]"
                >
                  <Download className="h-4 w-4 text-[#8C8C8C]" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onShowToast?.('CV will be available soon')}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#262626] bg-[#141414] px-6 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#3F3F46] hover:bg-[#1C1C1C]"
                >
                  <Download className="h-4 w-4 text-[#8C8C8C]" aria-hidden="true" />
                  <span>Download CV</span>
                </button>
              )}

              <span
                aria-hidden="true"
                className="mx-1 hidden h-6 w-px bg-[#262626] sm:block"
              />

              <div className="flex items-center gap-2.5">
                {socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.id] || Github;
                  const hasUrl = Boolean(social.url && social.url.trim());
                  const sharedClasses =
                    'inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#262626] bg-[#141414] text-[#8C8C8C] transition-colors hover:border-[#3F3F46] hover:bg-[#1C1C1C] hover:text-[#F5F5F5]';

                  if (hasUrl) {
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className={sharedClasses}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    );
                  }

                  return (
                    <button
                      key={social.id}
                      type="button"
                      aria-label={social.label}
                      onClick={() => onShowToast?.(`${social.label} link will be added soon`)}
                      className={sharedClasses}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Showcase + 2-Tile Compact Bento */}
          <div className="flex min-w-0 flex-col gap-3.5 lg:col-span-5">
            {/* Top Hero Card: WebGL 3D Centerpiece */}
            <div className="relative h-[260px] min-h-[260px] overflow-hidden rounded-2xl border border-[#262626] bg-[#141414] sm:h-[300px] lg:h-[340px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.045),transparent_68%)]"
              />

              <Suspense fallback={<Hero3DSkeleton />}>
                <Hero3DScene />
              </Suspense>

              <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full border border-[#262626] bg-[#0A0A0A]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#8C8C8C] uppercase backdrop-blur-sm select-none">
                3D REALTIME
              </span>
              <span className="pointer-events-none absolute right-3 bottom-3 z-10 rounded-full border border-[#262626] bg-[#0A0A0A]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#8C8C8C] uppercase backdrop-blur-sm select-none">
                DRAG TO ROTATE
              </span>
            </div>

            {/* Bottom 2-Tile Compact Bento Row */}
            <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
              <Tilt3DCard className="h-full">
                <SpotlightCard className="flex h-full flex-col justify-between gap-2 p-4 hover:bg-[#1C1C1C]">
                  <span className="font-mono text-2xl font-semibold tracking-[-0.03em] text-[#F5F5F5] sm:text-3xl">
                    {projectCount}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#F5F5F5]">Curated Works</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#8C8C8C]">
                      Software &bull; 3D &bull; UI/UX
                    </p>
                  </div>
                </SpotlightCard>
              </Tilt3DCard>

              <Tilt3DCard className="h-full">
                <SpotlightCard className="flex h-full flex-col justify-between gap-3 p-4 hover:bg-[#1C1C1C]">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#8C8C8C] uppercase">
                    FOCUS &amp; STACK
                  </p>
                  <ul className="flex flex-wrap gap-1.5" aria-label="Core focus stack">
                    {FOCUS_STACK.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[#262626] bg-[#0A0A0A]/80 px-2 py-0.5 font-mono text-[11px] text-[#A3A3A3]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
