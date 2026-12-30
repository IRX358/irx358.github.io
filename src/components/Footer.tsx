import { ArrowUp, Gamepad2, Terminal } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { BarcodeDecor } from './SwissUI';
import {
  openTerminalEgg,
  openTuxRunnerEgg,
  toggleGridInspector,
} from '@/lib/easterEggs';

const Footer = () => {
  const { footer } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-7 sm:py-10 bg-surface">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6">
        <div className="space-y-2">
          <p className="font-mono text-xs sm:text-sm uppercase tracking-wider text-foreground font-semibold">
            {footer.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-widest text-muted">
            <span>{footer.tag}</span>
            <button
              type="button"
              onClick={openTerminalEgg}
              className="inline-flex items-center gap-1 text-primary hover:underline cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>[&gt;_ SHELL]</span>
            </button>
            <button
              type="button"
              onClick={openTuxRunnerEgg}
              className="inline-flex items-center gap-1 text-signal-red hover:underline cursor-pointer"
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>[TUX_RUN.SH]</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-6 self-end md:self-auto">
          <BarcodeDecor onClick={toggleGridInspector} />

          <button
            type="button"
            onClick={scrollToTop}
            className="brutal-btn px-3.5 py-2 bg-bg text-foreground font-mono text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
