import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { portfolioData, SkillItem } from '@/data/portfolio';
import { SectionHeader } from './SwissUI';

const Skills = () => {
  const { skills } = portfolioData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const toggleSkill = (item: SkillItem) => {
    setSelectedSkill((prev) => (prev?.name === item.name ? null : item));
  };

  return (
    <section
      id="skills"
      ref={ref}
      className="py-11 sm:py-16 md:py-24 border-b-[1.5px] border-border"
    >
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader code={skills.code} heading={skills.heading} />

        {/* Interactive Skill Inspector Strip */}
        <div className="mb-5 sm:mb-8 min-h-[36px] flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2 bg-surface border-[1.5px] border-border font-mono text-[11px] sm:text-xs uppercase tracking-wider">
          {selectedSkill ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-2.5 h-2.5 bg-signal-red inline-block" aria-hidden="true" />
              <span className="font-bold text-foreground">{selectedSkill.name}</span>
              <span className="text-muted">— APPLIED IN:</span>
              <span className="text-primary font-semibold">
                {selectedSkill.projects?.join(' / ') || 'Core Stack'}
              </span>
            </div>
          ) : (
            <span className="text-muted">
              CORE HIGHLIGHTED IN RED // CLICK ANY CHIP TO INSPECT USAGE
            </span>
          )}

          {selectedSkill && (
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="text-signal-red hover:underline cursor-pointer"
            >
              [CLEAR]
            </button>
          )}
        </div>

        {/* 6 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skills.categories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.35, delay: catIdx * 0.06 }}
              className="brutal-card p-4 sm:p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b-[1.5px] border-border/25">
                  <h3 className="font-bold text-lg text-foreground tracking-tight">
                    {category.title}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    {category.code}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => {
                    const isSelected = selectedSkill?.name === item.name;
                    const isRedCore = Boolean(item.highlight);

                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => toggleSkill(item)}
                        className={`px-2.5 py-1.5 font-mono text-xs uppercase tracking-wide border-[1.5px] transition-colors duration-150 cursor-pointer text-left ${
                          isSelected
                            ? 'bg-cobalt text-white border-cobalt'
                            : isRedCore
                              ? 'bg-surface text-foreground border-signal-red hover:bg-cobalt hover:text-white hover:border-cobalt'
                              : 'bg-surface text-foreground border-border hover:bg-cobalt hover:text-white hover:border-cobalt'
                        }`}
                        aria-pressed={isSelected}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
