import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import Tilt3DCard from './Tilt3DCard';

export default function ProjectCard({ project, isFullWidth, onSelect }) {
  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={isFullWidth ? 'md:col-span-2' : ''}
    >
      <Tilt3DCard className="h-full">
        <SpotlightCard className="h-full hover:bg-[#1C1C1C] p-5 sm:p-6 focus-within:ring-2 focus-within:ring-[#F5F5F5]">
          <div className="flex flex-col sm:flex-row gap-5 items-stretch h-full">
            <div className="flex-1 sm:w-[55%] flex flex-col justify-between gap-4 min-w-0">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#8C8C8C]">
                  {project.index} / {project.categoryLabel}
                </p>

                <h3
                  className={`mt-2 text-xl sm:text-[1.35rem] font-semibold tracking-[-0.02em] text-[#F5F5F5] flex items-start gap-2 ${
                    isFullWidth ? 'justify-start' : 'justify-between'
                  }`}
                >
                  <button
                    type="button"
                    onClick={(e) => onSelect(project, e.currentTarget)}
                    className="text-left focus:outline-none after:absolute after:inset-0 after:content-[''] cursor-pointer"
                    aria-label={`View ${project.title} case study`}
                  >
                    {project.title}
                  </button>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 mt-1 text-[#8C8C8C] group-hover:text-[#F5F5F5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
                  {project.summary}
                </p>
              </div>

              <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="font-mono text-[11px] text-[#8C8C8C] bg-[#0A0A0A]/80 border border-[#262626] rounded-md px-2 py-0.5"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`overflow-hidden rounded-lg border border-[#262626] bg-[#0A0A0A] shrink-0 w-full sm:w-[45%] aspect-[4/3] ${
                isFullWidth ? 'md:w-[40%] md:aspect-[16/10] md:max-h-[260px] md:self-center' : ''
              }`}
            >
              <img
                src={project.thumbnail}
                alt={`${project.title} preview`}
                loading="lazy"
                className="w-full h-full object-cover grayscale-[85%] brightness-90 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-[1.04] transition-[filter,transform] duration-[400ms] ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
          </div>
        </SpotlightCard>
      </Tilt3DCard>
    </motion.article>
  );
}
