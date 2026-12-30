import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Terminal } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import { TuxPenguinSvg, BarcodeDecor } from '@/components/SwissUI';

const ERROR_LOG_LINES = [
  '> Initializing scan of virtual directory...',
  '> Error: Route not mapped in router configuration.',
  '> Checking local repository database...',
  '> Warning: Memory leak of curiosity detected.',
  '> Redirecting penguin scouts...',
  '> [TUX] Scout reports: Destination is empty space.',
  '> Suggestion: Turn back or warp to the home base.',
];

const TerminalLogs = () => {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLogs((prev) => {
        if (prev.length >= ERROR_LOG_LINES.length) {
          clearInterval(interval);
          return prev;
        }
        return [...prev, ERROR_LOG_LINES[prev.length]];
      });
    }, 550);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-mono text-left text-xs md:text-sm text-[#CFCFCC] space-y-1.5">
      {logs.map((log, index) => {
        if (!log) return null;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className={
              log.includes('Error:')
                ? 'text-[#FF6B5B]'
                : log.includes('[TUX]')
                  ? 'text-[#7A94FF]'
                  : ''
            }
          >
            {log}
          </motion.div>
        );
      })}
      {logs.length < ERROR_LOG_LINES.length && (
        <span className="animate-pulse inline-block w-2 h-4 bg-signal-red ml-1 align-middle" />
      )}
    </div>
  );
};

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen w-full bg-bg text-foreground swiss-grid-bg grain-overlay flex flex-col justify-between">
      {/* Top Bar */}
      <header className="border-b-[1.5px] border-border bg-bg px-4 md:px-6 py-2.5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="w-9 h-9 bg-paper-surface border-[1.5px] border-border overflow-hidden flex-shrink-0 shadow-[2px_2px_0_var(--border)]">
            <img src="/pfp0.jpg" alt="Irfan IR" className="w-full h-full object-cover" />
          </span>
          <span className="font-display-swiss text-base text-foreground">IRFAN IR</span>
        </Link>
        <ThemeToggle />
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 md:px-6 py-8 md:py-12 flex-1 flex items-center justify-center">
        <div className="w-full max-w-3xl brutal-card overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Cobalt Left Strip */}
            <div className="md:col-span-3 bg-cobalt text-white p-4 sm:p-5 border-b-[1.5px] md:border-b-0 md:border-r-[1.5px] border-border flex flex-row md:flex-col justify-between items-center md:items-start">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-white/80">
                  ERR // 404
                </p>
                <span className="inline-block w-3.5 h-3.5 bg-signal-red mt-2" />
              </div>

              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-paper-surface border-2 border-ink p-2 shadow-[4px_4px_0_#111111]"
              >
                <TuxPenguinSvg className="w-10 h-10 sm:w-12 sm:h-12" />
              </motion.div>
            </div>

            {/* Right Editorial Error Body */}
            <div className="md:col-span-9 p-5 sm:p-8 space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-muted mb-1.5 break-all">
                  ROUTE: {location.pathname}
                </p>
                <div className="flex items-end gap-3">
                  <h1 className="font-display-swiss text-5xl sm:text-7xl text-foreground">
                    404
                  </h1>
                  <span className="w-4 h-4 bg-signal-red mb-1.5" aria-hidden="true" />
                </div>
                <p className="text-base sm:text-xl font-bold text-foreground mt-2.5">
                  Even curiosity hits an unmapped route.
                </p>
              </div>

              {/* Swiss Brutalist Terminal Console */}
              <div className="bg-ink text-[#EDEBE6] border-[1.5px] border-border p-3.5 sm:p-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-2 mb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#A3A19B] flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-signal-red" />
                    system_error_log.sh
                  </span>
                  <span className="w-2.5 h-2.5 bg-signal-red inline-block" />
                </div>
                <TerminalLogs />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <Link
                  to="/"
                  className="brutal-btn px-5 py-2.5 bg-cobalt text-white font-mono text-xs sm:text-sm uppercase tracking-wider font-semibold inline-flex items-center gap-2"
                >
                  <Home className="w-4 h-4" />
                  Warp to Safety (Go Home)
                </Link>
                <BarcodeDecor />
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t-[1.5px] border-border bg-surface px-4 md:px-6 py-4 text-center font-mono text-xs uppercase tracking-widest text-muted">
        © 2026 Irfan IR | Built with curiosity.
      </footer>
    </div>
  );
};

export default NotFound;
