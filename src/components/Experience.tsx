import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { SectionHeader } from './SwissUI';

const Experience = () => {
  const { experience } = portfolioData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="experience"
      ref={ref}
      className="py-11 sm:py-16 md:py-24 border-b-[1.5px] border-border swiss-grid-bg"
    >
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader code={experience.code} heading={experience.heading} />

        {/* Vertical Timeline with Cobalt Line & Red Square Markers */}
        <div className="relative pl-6 sm:pl-10 max-w-4xl">
          {/* Cobalt Vertical Line */}
          <div
            className="absolute left-[6px] sm:left-[9px] top-2 bottom-2 w-[3px] bg-cobalt"
            aria-hidden="true"
          />

          <div className="space-y-5 sm:space-y-8">
            {experience.items.map((item, idx) => (
              <motion.article
                key={`${item.company}-${item.role}`}
                initial={{ opacity: 0, x: -16 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Signal Red Square Marker */}
                <span
                  className="absolute -left-6 sm:-left-10 top-5 sm:top-6 w-3.5 h-3.5 sm:w-5 sm:h-5 bg-signal-red border-[1.5px] border-ink"
                  aria-hidden="true"
                />

                <div className="brutal-card p-4 sm:p-6 transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">
                      {item.role}{' '}
                      <span className="text-primary font-mono text-sm sm:text-base">
                        @ {item.company}
                      </span>
                    </h3>
                    <span className="font-mono text-xs uppercase tracking-wider px-2.5 py-1 border border-border bg-bg text-foreground">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-foreground/85 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 border border-border/40 bg-bg text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
