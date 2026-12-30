import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Terminal, Gamepad2 } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { portfolioData } from '@/data/portfolio';
import { openTerminalEgg, openTuxRunnerEgg } from '@/lib/easterEggs';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { navigation, siteMeta } = portfolioData;

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-bg border-b-[1.5px] border-border">
      <nav
        className="container mx-auto px-4 md:px-6 py-2.5 md:py-3 flex items-center justify-between gap-2 sm:gap-3"
        aria-label="Main navigation"
      >
        {/* Logo: IR monogram in black square + IRFAN IR + PRODUCT / GTM / ENGINEERING */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#home');
          }}
          className="flex items-center gap-2 sm:gap-3 group min-w-0"
        >
          <span className="w-9 h-9 sm:w-10 sm:h-10 bg-ink text-white border-[1.5px] border-border flex items-center justify-center font-display-swiss text-base sm:text-lg tracking-tight flex-shrink-0 group-hover:bg-cobalt transition-colors">
            {siteMeta.monogram}
          </span>
          <div className="leading-tight truncate">
            <span className="block font-display-swiss text-sm sm:text-lg text-foreground tracking-tight">
              IRFAN IR
            </span>
            <span className="hidden xs:block sm:block font-mono text-[9px] sm:text-[11px] uppercase tracking-widest text-muted truncate">
              {siteMeta.subtitle}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="flex items-center gap-5">
            {navigation.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="font-mono text-xs uppercase tracking-wider text-foreground hover:text-primary transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-signal-red hover:after:w-full after:transition-all after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="h-5 w-[1.5px] bg-border/30" aria-hidden="true" />

          {/* Right: Tux Game, Terminal, GitHub, LinkedIn, [LIGHT/DARK] Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openTuxRunnerEgg}
              className="brutal-btn p-2 bg-surface text-foreground hover:bg-signal-red hover:text-white cursor-pointer"
              aria-label="Play Tux Runner mini-game"
              title="Play TUX_RUN.SH"
            >
              <Gamepad2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={openTerminalEgg}
              className="brutal-btn p-2 bg-surface text-foreground hover:bg-cobalt hover:text-white cursor-pointer"
              aria-label="Open interactive terminal"
              title="Open Linux Terminal (~)"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <a
              href={siteMeta.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn p-2 bg-surface text-foreground hover:bg-cobalt hover:text-white"
              aria-label="GitHub profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={siteMeta.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn p-2 bg-surface text-foreground hover:bg-cobalt hover:text-white"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden flex-shrink-0">
          <button
            type="button"
            onClick={openTuxRunnerEgg}
            className="brutal-btn p-2 bg-surface text-foreground hover:bg-signal-red hover:text-white cursor-pointer"
            aria-label="Play Tux Runner mini-game"
            title="Play TUX_RUN.SH"
          >
            <Gamepad2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={openTerminalEgg}
            className="brutal-btn p-2 bg-surface text-foreground hover:bg-cobalt hover:text-white cursor-pointer"
            aria-label="Open interactive terminal"
            title="Open Linux Terminal"
          >
            <Terminal className="w-4 h-4" />
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="brutal-btn p-2 bg-surface text-foreground cursor-pointer"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer - Same Order */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-bg border-t-[1.5px] border-border overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {navigation.items.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="font-mono text-sm uppercase tracking-wider text-foreground hover:text-primary py-2 border-b border-border/15 flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-muted">0{idx + 1}</span>
                </a>
              ))}

              <div className="flex items-center gap-3 pt-2.5">
                <a
                  href={siteMeta.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn flex-1 py-2 px-3 bg-surface text-foreground font-mono text-xs uppercase flex items-center justify-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href={siteMeta.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn flex-1 py-2 px-3 bg-surface text-foreground font-mono text-xs uppercase flex items-center justify-center gap-2"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navigation;
