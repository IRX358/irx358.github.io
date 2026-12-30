import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { SectionHeader } from './SwissUI';

const About = () => {
  const { about } = portfolioData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
      ref={ref}
      className="py-11 sm:py-16 md:py-24 border-b-[1.5px] border-border relative"
    >
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader code={about.code} heading={about.heading} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Narrative Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-4 sm:space-y-5"
          >
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'text-lg sm:text-2xl font-bold text-foreground tracking-tight'
                    : idx === about.paragraphs.length - 1
                      ? 'text-sm sm:text-lg font-semibold text-foreground border-l-4 border-cobalt pl-3.5 sm:pl-4 py-1'
                      : 'text-sm sm:text-[17px] text-foreground/85 leading-relaxed'
                }
              >
                {paragraph}
              </p>
            ))}

            {/* Achievement Strip (Proof Chips) */}
            <div className="pt-2 sm:pt-4">
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-muted mb-2.5 sm:mb-3">
                PROOF &amp; LEADERSHIP
              </p>
              <div className="flex flex-wrap gap-2">
                {about.achievements.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 sm:px-3 sm:py-1.5 bg-surface border-[1.5px] border-border font-mono text-[11px] sm:text-xs uppercase tracking-wider text-foreground shadow-hard-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Polaroid Photo with Square Corners + Safe Area Annotation */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative pt-14 sm:pt-20 w-full max-w-[300px] sm:max-w-sm">
              {/* Handwritten Caveat Annotation + Animated Red Arrow in Safe Area Above Photo */}
              <div className="absolute top-0 left-2 sm:left-0 z-20 pointer-events-none select-none">
                <span
                  className="font-handwritten text-2xl sm:text-[26px] font-bold text-signal-red inline-block whitespace-nowrap"
                  style={{ transform: 'rotate(-4deg)' }}
                >
                  {about.photoAnnotation}
                </span>
                <svg
                  width="68"
                  height="52"
                  viewBox="0 0 68 52"
                  fill="none"
                  className="text-signal-red ml-6 mt-1"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M 8 4 C 12 20, 26 32, 46 46"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="square"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 0.7, delay: 0.45 }}
                  />
                  <motion.path
                    d="M 35 44 L 46 46 L 42 35"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 0.3, delay: 1.05 }}
                  />
                </svg>
              </div>

              {/* Square-corner Polaroid Frame */}
              <div className="bg-surface border-[1.5px] border-border p-3.5 pb-6 shadow-hard">
                <div className="aspect-[7/8] w-full overflow-hidden border border-border/30 bg-bg">
                  <img
                    src={about.photo}
                    alt="Irfan IR portrait in Bengaluru"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <p className="font-handwritten text-2xl font-bold text-foreground leading-none">
                    {about.photoCaption}
                  </p>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    IMG.02
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Merged Operating Principles / Strengths Mono Strip */}
        <div className="mt-9 sm:mt-14 pt-4 sm:pt-6 border-t-[1.5px] border-border/30 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-widest text-signal-red font-bold mr-2">
            OPERATING ETHOS //
          </span>
          <p className="font-mono text-xs sm:text-sm uppercase tracking-wider text-foreground font-medium">
            {about.strengths.join(' / ')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
