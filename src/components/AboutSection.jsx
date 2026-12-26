import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function AboutSection() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-24 border-t border-[#262626] scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8C8C8C]">
          Background
        </p>
        <h2
          id="about-heading"
          className="mt-2 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F5F5F5]"
        >
          {about.heading}
        </h2>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-[#A3A3A3]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#262626] bg-[#141414] p-6">
            <dl className="divide-y divide-[#262626]">
              {about.details.map((detail) => (
                <div
                  key={detail.label}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col gap-1"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8C8C]">
                    {detail.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#F5F5F5]">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
