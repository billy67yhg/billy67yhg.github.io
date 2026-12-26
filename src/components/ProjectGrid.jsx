import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function ProjectGrid({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = portfolioData.categories || [
    'All',
    'Software Dev',
    'Game & 3D',
    'UI/UX & Design',
  ];

  const categoryCounts = useMemo(() => {
    const counts = { All: portfolioData.projects.length };
    for (const cat of categories) {
      if (cat !== 'All') {
        counts[cat] = portfolioData.projects.filter((p) => p.category === cat).length;
      }
    }
    return counts;
  }, [categories]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return portfolioData.projects;
    return portfolioData.projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-20 sm:py-24 scroll-mt-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8C8C8C]">
            Selected Works
          </p>
          <h2
            id="work-heading"
            className="mt-2 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F5F5F5]"
          >
            Selected Works
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            const count = categoryCounts[cat] ?? 0;

            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0A0A0A] border border-transparent'
                    : 'text-[#A3A3A3] hover:text-[#F5F5F5] bg-[#141414] border border-[#262626] hover:border-[#3F3F46]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#FFFFFF]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">
                  {cat} ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              isFullWidth={
                filteredProjects.length % 2 === 1 && index === filteredProjects.length - 1
              }
              onSelect={onSelectProject}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
