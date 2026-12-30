import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { portfolioData, CertificationItem } from '@/data/portfolio';
import { SectionHeader } from './SwissUI';

const IssuerMark = ({ code }: { code: CertificationItem['code'] }) => {
  if (code === 'freecodecamp') {
    return (
      <div className="w-10 h-10 bg-ink text-white border-[1.5px] border-border flex items-center justify-center flex-shrink-0">
        <span className="font-mono text-xs font-bold tracking-tighter">(&#x1F525;)</span>
      </div>
    );
  }
  if (code === 'hackerrank') {
    return (
      <div className="w-10 h-10 bg-ink text-white border-[1.5px] border-border flex items-center justify-center flex-shrink-0 gap-0.5">
        <span className="font-display-swiss text-sm">H</span>
        <span className="w-2.5 h-3.5 bg-[#00EA64] inline-block" />
      </div>
    );
  }
  if (code === 'accenture') {
    return (
      <div className="w-10 h-10 bg-cobalt text-white border-[1.5px] border-border flex items-center justify-center flex-shrink-0">
        <span className="font-display-swiss text-lg leading-none">&gt;</span>
      </div>
    );
  }
  return (
    <div className="w-10 h-10 bg-surface text-foreground border-[1.5px] border-border flex items-center justify-center flex-shrink-0">
      <span className="font-display-swiss text-sm tracking-tight">
        D<span className="text-signal-red">.</span>
      </span>
    </div>
  );
};

const Certifications = () => {
  const { certifications } = portfolioData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="certifications"
      ref={ref}
      className="py-11 sm:py-16 md:py-24 border-b-[1.5px] border-border"
    >
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader code={certifications.code} heading={certifications.heading} />

        {/* Compact 3-col Desktop, 1-col Mobile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {certifications.items.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="brutal-card p-4 flex items-center gap-3.5"
            >
              <IssuerMark code={cert.code} />
              <div className="min-w-0">
                <h3 className="font-bold text-sm sm:text-base text-foreground leading-snug">
                  {cert.title}
                </h3>
                <p className="font-mono text-xs uppercase tracking-wider text-muted mt-0.5">
                  {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
