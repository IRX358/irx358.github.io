import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { portfolioData, ProjectItem } from '@/data/portfolio';
import { SectionHeader, TuxPenguinSvg } from './SwissUI';

const TUX_QUIPS = ['git clone!', 'FOSS!', 'sudo run', 'curl -sL', 'ssh -i'];

const ProjectCard = ({ project, index }: { project: ProjectItem; index: number }) => {
  const [hovered, setHovered] = useState(false);
  const quip = TUX_QUIPS[index % TUX_QUIPS.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative brutal-card p-4 sm:p-6 flex flex-col justify-between transition-transform duration-150 hover:-translate-x-1 hover:-translate-y-1 overflow-hidden"
    >
      {/* Signature Linux Tux Penguin Peeping Easter Egg on Hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ y: 48, opacity: 0, rotate: 14 }}
            animate={{ y: 6, opacity: 1, rotate: -6 }}
            exit={{ y: 48, opacity: 0, rotate: 14 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="absolute bottom-0 right-3 z-20 pointer-events-none flex items-end gap-1"
            aria-hidden="true"
          >
            <span className="font-mono text-[10px] uppercase bg-paper-surface text-ink border border-ink px-1.5 py-0.5 mb-7 shadow-[2px_2px_0_#111111]">
              {quip}
            </span>
            <TuxPenguinSvg className="w-11 h-11" />
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        {/* Card Header: Index Number + Status Chip */}
        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b-[1.5px] border-border/20">
          <span className="font-mono text-sm font-bold text-primary tracking-wider">
            {project.id}
          </span>
          <span
            className={`font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 border border-border ${
              project.status === 'Ongoing'
                ? 'bg-signal-red text-white border-ink'
                : 'bg-bg text-foreground'
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 tracking-tight">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm sm:text-[15px] text-foreground/85 leading-relaxed mb-5">
          {project.description}
        </p>
      </div>

      <div>
        {/* Tech Chips */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] uppercase tracking-wide px-2 py-0.5 bg-bg border border-border/50 text-foreground"
            >
              {t}
            </span>
          ))}
        </div>

        {/* GitHub Link */}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold text-primary hover:text-signal-red transition-colors"
        >
          <Github className="w-4 h-4" />
          <span>View on GitHub</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const { projects } = portfolioData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="projects"
      ref={ref}
      className="py-11 sm:py-16 md:py-24 border-b-[1.5px] border-border swiss-grid-bg"
    >
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader
          code={projects.code}
          heading="Projects"
          subtitle={projects.heading}
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {projects.items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
