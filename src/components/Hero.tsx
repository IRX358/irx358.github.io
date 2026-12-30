import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { AsteriskDecor, TuxPenguinSvg } from './SwissUI';
import {
  openTerminalEgg,
  openTuxRunnerEgg,
  triggerTuxToast,
} from '@/lib/easterEggs';

/* Die-cut Stickers matching the uploaded banner — always paper-white in both modes */
interface StickerProps {
  dragConstraints: React.RefObject<HTMLElement>;
  className?: string;
  initialRotate?: number;
}

const LinuxSticker = ({
  dragConstraints,
  className = '',
  initialRotate = -7,
}: StickerProps) => (
  <motion.button
    type="button"
    drag
    dragConstraints={dragConstraints}
    dragElastic={0.05}
    dragMomentum={false}
    whileDrag={{ scale: 1.08, zIndex: 50 }}
    onTap={() => triggerTuxToast()}
    initial={{ rotate: initialRotate }}
    style={{ touchAction: 'none' }}
    className={`sticker-card relative z-30 px-3 py-2 flex flex-col items-center gap-1 cursor-grab active:cursor-grabbing select-none touch-none ${className}`}
    title="Drag me around or tap Tux for a Linux fortune!"
    aria-label="Linux Tux sticker — drag or tap for open source quote"
  >
    <div className="relative pointer-events-none">
      <TuxPenguinSvg className="w-10 h-10 sm:w-11 sm:h-11" />
      <AsteriskDecor className="w-3.5 h-3.5 text-ink absolute -top-1 -right-2" />
    </div>
    <span className="font-handwritten text-base sm:text-lg leading-none font-bold text-ink pointer-events-none">
      linux
    </span>
  </motion.button>
);

const DockerSticker = ({
  dragConstraints,
  className = '',
  initialRotate = 6,
}: StickerProps) => (
  <motion.div
    drag
    dragConstraints={dragConstraints}
    dragElastic={0.05}
    dragMomentum={false}
    whileDrag={{ scale: 1.08, zIndex: 50 }}
    initial={{ rotate: initialRotate }}
    style={{ touchAction: 'none' }}
    className={`sticker-card relative z-30 px-3 py-2 flex flex-col items-center gap-1 cursor-grab active:cursor-grabbing select-none touch-none ${className}`}
    title="Drag me anywhere inside the Hero!"
  >
    <svg
      viewBox="0 0 64 44"
      className="w-11 h-7 sm:w-12 sm:h-8 pointer-events-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="14" y="13" width="8" height="7" fill="#2496ED" stroke="#111111" strokeWidth="1.2" />
      <rect x="23" y="13" width="8" height="7" fill="#2496ED" stroke="#111111" strokeWidth="1.2" />
      <rect x="32" y="13" width="8" height="7" fill="#2496ED" stroke="#111111" strokeWidth="1.2" />
      <rect x="23" y="5" width="8" height="7" fill="#2496ED" stroke="#111111" strokeWidth="1.2" />
      <rect x="32" y="5" width="8" height="7" fill="#2496ED" stroke="#111111" strokeWidth="1.2" />
      <path
        d="M8 22H46C49 22 52 19 54 15C56 17 57 20 55 24C58 24 60 25 61 27C58 28 55 28 52 28C48 36 39 40 27 40C14 40 7 33 8 22Z"
        fill="#2496ED"
        stroke="#111111"
        strokeWidth="1.5"
      />
      <circle cx="17" cy="29" r="1.5" fill="#FFFFFF" />
    </svg>
    <span className="font-handwritten text-base sm:text-lg leading-none font-bold text-ink pointer-events-none">
      docker
    </span>
  </motion.div>
);

const GtmFunnelSticker = ({
  dragConstraints,
  className = '',
  initialRotate = -5,
}: StickerProps) => (
  <motion.div
    drag
    dragConstraints={dragConstraints}
    dragElastic={0.05}
    dragMomentum={false}
    whileDrag={{ scale: 1.08, zIndex: 50 }}
    initial={{ rotate: initialRotate }}
    style={{ touchAction: 'none' }}
    className={`sticker-card relative z-30 px-3 py-2 flex flex-col items-center gap-1 cursor-grab active:cursor-grabbing select-none touch-none ${className}`}
    title="Drag me anywhere inside the Hero!"
  >
    <svg
      viewBox="0 0 60 48"
      className="w-11 h-8 sm:w-12 sm:h-9 pointer-events-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polygon points="4,4 56,4 48,16 12,16" fill="#0F3BDE" stroke="#111111" strokeWidth="1.5" />
      <text x="30" y="13" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="bold">
        GTM
      </text>
      <polygon points="14,19 46,19 40,30 20,30" fill="#111111" stroke="#111111" strokeWidth="1.5" />
      <polygon points="22,33 38,33 34,44 26,44" fill="#FF2E17" stroke="#111111" strokeWidth="1.5" />
    </svg>
    <span className="font-handwritten text-sm sm:text-base leading-none font-bold text-ink whitespace-nowrap pointer-events-none">
      GTM funnel
    </span>
  </motion.div>
);

const RoadmapSticker = ({
  dragConstraints,
  className = '',
  initialRotate = 5,
}: StickerProps) => (
  <motion.div
    drag
    dragConstraints={dragConstraints}
    dragElastic={0.05}
    dragMomentum={false}
    whileDrag={{ scale: 1.08, zIndex: 50 }}
    initial={{ rotate: initialRotate }}
    style={{ touchAction: 'none' }}
    className={`sticker-card relative z-30 px-2.5 py-2 flex flex-col items-center gap-1 cursor-grab active:cursor-grabbing select-none touch-none ${className}`}
    title="Drag me anywhere inside the Hero!"
  >
    <svg
      viewBox="0 0 56 46"
      className="w-10 h-8 sm:w-11 sm:h-9 pointer-events-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 38C10 30 38 32 38 24C38 17 16 19 16 12C16 7 34 7 42 7"
        stroke="#111111"
        strokeWidth="2"
        strokeDasharray="3 3"
      />
      <circle cx="10" cy="38" r="3.5" fill="#0F3BDE" stroke="#111111" strokeWidth="1.2" />
      <circle cx="38" cy="24" r="3.5" fill="#FF2E17" stroke="#111111" strokeWidth="1.2" />
      <circle cx="16" cy="12" r="3.5" fill="#111111" />
      <path d="M44 4V16M44 4L52 7.5L44 11" stroke="#111111" strokeWidth="1.8" fill="#111111" />
    </svg>
    <span className="font-handwritten text-sm sm:text-base leading-none font-bold text-ink whitespace-nowrap text-center pointer-events-none">
      product roadmap
    </span>
  </motion.div>
);

const TerminalSticker = ({
  dragConstraints,
  className = '',
  initialRotate = -6,
}: StickerProps) => (
  <motion.button
    type="button"
    drag
    dragConstraints={dragConstraints}
    dragElastic={0.05}
    dragMomentum={false}
    whileDrag={{ scale: 1.08, zIndex: 50 }}
    onTap={() => openTerminalEgg()}
    initial={{ rotate: initialRotate }}
    style={{ touchAction: 'none' }}
    className={`sticker-card relative z-30 p-1.5 sm:p-2 flex flex-col items-center gap-1 cursor-grab active:cursor-grabbing select-none touch-none ${className}`}
    title="Drag me around or tap to open interactive Linux terminal"
    aria-label="Terminal sticker — drag or tap to open Linux terminal"
  >
    <div className="w-14 h-11 sm:w-16 sm:h-12 bg-ink border border-ink p-1.5 flex flex-col justify-between text-left pointer-events-none">
      <div className="flex items-center gap-1">
        <span className="w-1.5 h-1.5 bg-signal-red inline-block" />
        <span className="w-1.5 h-1.5 bg-white/40 inline-block" />
      </div>
      <span className="font-mono text-xs sm:text-sm font-bold text-signal-red leading-none">
        &gt;_
      </span>
      <span className="font-handwritten text-xs sm:text-sm text-paper-surface leading-none self-end">
        terminal
      </span>
    </div>
  </motion.button>
);

const TuxGameSticker = ({
  dragConstraints,
  className = '',
  initialRotate = 4,
}: StickerProps) => (
  <motion.button
    type="button"
    drag
    dragConstraints={dragConstraints}
    dragElastic={0.05}
    dragMomentum={false}
    whileDrag={{ scale: 1.08, zIndex: 50 }}
    onTap={() => openTuxRunnerEgg()}
    initial={{ rotate: initialRotate }}
    style={{ touchAction: 'none' }}
    className={`sticker-card relative z-30 px-2.5 py-2 flex flex-col items-center gap-1 cursor-grab active:cursor-grabbing select-none touch-none ${className}`}
    title="Drag me around or tap to play TUX_RUN.SH mini-game!"
    aria-label="Tux Runner game sticker — drag or tap to play"
  >
    <div className="w-14 h-9 bg-cobalt border border-ink flex items-center justify-between px-1.5 pointer-events-none">
      <TuxPenguinSvg className="w-6 h-6" />
      <span className="w-3 h-4 bg-signal-red border border-ink inline-block" />
    </div>
    <span className="font-handwritten text-sm sm:text-base leading-none font-bold text-ink whitespace-nowrap pointer-events-none">
      tux_run.sh
    </span>
  </motion.button>
);

const Hero = () => {
  const { hero, siteMeta } = portfolioData;
  const heroRef = useRef<HTMLElement>(null);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden border-b-[1.5px] border-border swiss-grid-bg"
    >
      <div className="relative grid grid-cols-1 lg:grid-cols-12 lg:min-h-[calc(100vh-66px)]">
        {/* LEFT COBALT VERTICAL PANEL (Banner Signature) */}
        <div className="relative bg-cobalt text-white lg:col-span-3 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-border min-h-[82px] lg:min-h-full overflow-visible">
          {/* Top-left mono metadata */}
          <div className="px-4 py-3 sm:p-5 relative z-10 flex items-center justify-between lg:block">
            <div className="flex items-center gap-3 lg:block">
              <div>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-white/90">
                  IR — 2026
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-white/80">
                  PORTFOLIO SYS.01
                </p>
              </div>
              <span
                className="inline-block w-3 h-3 sm:w-3.5 sm:h-3.5 bg-signal-red lg:mt-2.5"
                aria-hidden="true"
              />
            </div>

            <span className="lg:hidden font-mono text-[10px] uppercase tracking-widest text-white/85 border border-white/40 px-2 py-0.5">
              {siteMeta.coordinates}
            </span>
          </div>

          {/* Vertical rotated mono text on far-left edge (desktop) */}
          <span
            className="hidden lg:block absolute left-3 top-1/2 -translate-y-1/2 -rotate-90 origin-center font-mono text-[10px] tracking-[0.25em] uppercase text-white/75 whitespace-nowrap select-none pointer-events-none"
            aria-hidden="true"
          >
            SWISS GRID — 12 COL
          </span>

          {/* Diagonal Signal Red stripe cutting through cobalt panel */}
          <div
            className="hidden lg:block absolute -left-8 bottom-32 w-[140%] h-9 bg-signal-red -rotate-[32deg] pointer-events-none"
            aria-hidden="true"
          />

          {/* White quarter-circle arc at bottom-left — kept clean & empty of stickers */}
          <svg
            viewBox="0 0 180 180"
            className="hidden lg:block absolute bottom-0 left-0 w-44 h-44 pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 24C86 24 156 94 156 180"
              stroke="#F4F2ED"
              strokeWidth="2.5"
            />
          </svg>

          {/* Huge solid black circle overlapping the cobalt-paper seam */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="hidden lg:block absolute top-10 -right-14 w-40 h-40 xl:w-44 xl:h-44 rounded-full bg-ink z-10 pointer-events-none"
            aria-hidden="true"
          />

          {/* Desktop Left-Zone Draggable Stickers (strictly inside cobalt area, zero text overlap, never bottom-left) */}
          <div className="hidden lg:block relative z-30 h-full pointer-events-none">
            <div className="pointer-events-auto absolute top-28 left-8 xl:left-12">
              <LinuxSticker dragConstraints={heroRef} />
            </div>
            <div className="pointer-events-auto absolute top-56 left-16 xl:left-24">
              <DockerSticker dragConstraints={heroRef} />
            </div>
          </div>
        </div>

        {/* RIGHT PAPER EDITORIAL AREA */}
        <div className="relative lg:col-span-9 px-4 sm:px-8 md:px-12 lg:pl-28 lg:pr-56 xl:pr-64 py-7 sm:py-12 lg:py-14 flex flex-col justify-between">
          {/* Top-right geometric decor (Asterisk + Cobalt ring — clicking IR/01 * launches Tux Runner!) */}
          <div
            className="hidden sm:block absolute -top-10 -right-10 w-44 h-44 rounded-full border-[3px] border-cobalt pointer-events-none"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={openTuxRunnerEgg}
            className="hidden md:flex absolute top-7 right-10 items-center gap-2.5 text-foreground/90 hover:text-primary transition-colors z-30 cursor-pointer group"
            title="SYS.EGG // Click to launch tux_run.sh mini-game"
            aria-label="Launch Tux Runner Easter egg mini-game"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest border-[1.5px] border-border px-2 py-0.5 bg-surface group-hover:bg-cobalt group-hover:text-white group-hover:border-cobalt transition-colors">
              IR/01
            </span>
            <AsteriskDecor className="w-7 h-7 group-hover:rotate-45 transition-transform duration-200" />
          </button>

          {/* Red quarter circle bottom-right */}
          <div
            className="hidden md:block absolute bottom-0 right-0 w-20 h-20 bg-signal-red rounded-tl-full pointer-events-none"
            aria-hidden="true"
          />

          {/* Top Mono Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-5 sm:mb-8 flex flex-wrap items-center justify-between gap-2"
          >
            <p className="font-mono text-[11px] sm:text-sm uppercase tracking-widest text-muted">
              {siteMeta.systemLabel}
            </p>
            <span className="hidden lg:inline-block font-mono text-xs text-muted">
              {siteMeta.coordinates}
            </span>
          </motion.div>

          {/* Centerpiece: IRFAN / IR + Red Bar + Tagline + Copy + CTAs */}
          <div className="max-w-2xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="inline-flex flex-col max-w-full"
            >
              <h1 className="font-display-swiss text-[3.5rem] sm:text-[5.25rem] md:text-[6.75rem] xl:text-[7.75rem] text-foreground select-none">
                IRFAN
              </h1>
              <span
                className="font-display-swiss text-[3.25rem] sm:text-[4.75rem] md:text-[6rem] xl:text-[7rem] text-primary self-end -mt-1.5 sm:-mt-3 select-none"
                aria-label="IR"
              >
                IR
              </span>
            </motion.div>

            {/* Signal Red Bar under name */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              style={{ transformOrigin: 'left' }}
              className="h-3 sm:h-4 w-full max-w-xl bg-signal-red mt-2.5 sm:mt-3 mb-4 sm:mb-5"
              aria-hidden="true"
            />

            {/* Tagline with Signal Red Square */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.22 }}
              className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6"
            >
              <span className="w-4 h-4 sm:w-5 sm:h-5 bg-signal-red flex-shrink-0" aria-hidden="true" />
              <p className="text-lg sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                {siteMeta.tagline}
              </p>
            </motion.div>

            {/* Role Line Mono */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.28 }}
              className="font-mono text-[11px] sm:text-sm uppercase tracking-wider text-primary font-semibold mb-3 sm:mb-4 leading-relaxed"
            >
              {hero.roleLine}
            </motion.p>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.32 }}
              className="text-sm sm:text-lg text-foreground/90 max-w-xl mb-6 sm:mb-8 leading-relaxed"
            >
              {hero.subtext}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.38 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#projects');
                }}
                className="brutal-btn px-4 sm:px-6 py-2.5 sm:py-3 bg-cobalt text-white font-mono text-xs sm:text-sm uppercase tracking-wider font-semibold inline-flex items-center gap-2"
              >
                View Work
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={hero.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn px-4 sm:px-6 py-2.5 sm:py-3 bg-surface text-foreground font-mono text-xs sm:text-sm uppercase tracking-wider font-semibold inline-flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                Resume
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact');
                }}
                className="font-mono text-xs sm:text-sm uppercase tracking-wider font-semibold text-foreground hover:text-primary px-2 py-2 inline-flex items-center gap-1.5 underline underline-offset-4 decoration-2 decoration-signal-red"
              >
                Contact
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </div>

          {/* Desktop Right-Lane Draggable Stickers (dedicated clear lane — zero text overlap!) */}
          <div className="hidden lg:block pointer-events-none">
            <div className="pointer-events-auto absolute top-24 right-8 xl:right-14 z-30">
              <GtmFunnelSticker dragConstraints={heroRef} />
            </div>
            <div className="pointer-events-auto absolute top-52 right-6 xl:right-10 z-30">
              <RoadmapSticker dragConstraints={heroRef} />
            </div>
            <div className="pointer-events-auto absolute bottom-36 right-12 xl:right-20 z-30">
              <TerminalSticker dragConstraints={heroRef} />
            </div>
            <div className="pointer-events-auto absolute bottom-12 right-24 xl:right-32 z-30">
              <TuxGameSticker dragConstraints={heroRef} />
            </div>
          </div>

          {/* Mobile / Tablet Compact Draggable Sticker Shelf (z-30 sits ABOVE text so dragged stickers never get stuck behind text) */}
          <div className="lg:hidden relative z-30 mt-7 pt-4 border-t border-border/20">
            <div className="flex flex-wrap items-center gap-3 relative z-30">
              <LinuxSticker dragConstraints={heroRef} />
              <DockerSticker dragConstraints={heroRef} />
              <TerminalSticker dragConstraints={heroRef} />
              <TuxGameSticker dragConstraints={heroRef} />
              <GtmFunnelSticker dragConstraints={heroRef} />
              <RoadmapSticker dragConstraints={heroRef} />
            </div>
          </div>

          {/* Bottom Micro-Metadata Row */}
          <div className="hidden sm:flex items-center justify-between pt-8 font-mono text-[11px] uppercase tracking-widest text-muted">
            <span>IRFAN IR — CURIOSITY DRIVES ME</span>
            <span> // ALL GRID LINES INTENTIONAL</span>
            <button
              type="button"
              onClick={openTerminalEgg}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              [PRESS ` FOR SHELL]
            </button>
          </div>
        </div>
      </div>

      {/* Single Core-Skills Marquee Under Hero */}
      <div className="bg-surface border-t-[1.5px] border-border py-2.5 sm:py-3 overflow-hidden">
        <div className="marquee-track flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {hero.marqueeCoreSkills.map((skill, idx) => (
                <div key={`${dup}-${idx}`} className="flex items-center">
                  <span className="font-mono text-[11px] sm:text-sm uppercase tracking-widest font-semibold text-foreground px-4 sm:px-5 whitespace-nowrap">
                    {skill}
                  </span>
                  <span
                    className="w-2 h-2 bg-signal-red inline-block flex-shrink-0"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
