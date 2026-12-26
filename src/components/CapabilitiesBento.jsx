import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import Tilt3DCard from './Tilt3DCard';

export default function CapabilitiesBento() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="py-20 sm:py-24 border-t border-[#262626] scroll-mt-20"
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8C8C8C]">
          Core Disciplines
        </p>
        <h2
          id="capabilities-heading"
          className="mt-2 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F5F5F5]"
        >
          Capabilities &amp; Tech Stack
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        {portfolioData.capabilities.map((capability, index) => (
          <motion.div
            key={capability.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.45,
              delay: index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Tilt3DCard className="h-full">
              <SpotlightCard className="h-full hover:bg-[#1C1C1C] p-6 flex flex-col justify-between gap-6">
                <div>
                  <span className="font-mono text-xs tracking-[0.12em] text-[#8C8C8C]">
                    {capability.index}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F5]">
                    {capability.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A3A3A3]">
                    {capability.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-1.5" aria-label={`${capability.title} stack`}>
                  {capability.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-[11px] text-[#8C8C8C] bg-[#0A0A0A]/80 border border-[#262626] rounded-md px-2.5 py-1"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Tilt3DCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
