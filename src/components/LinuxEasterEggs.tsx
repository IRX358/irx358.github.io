import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal as TerminalIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { portfolioData } from '@/data/portfolio';
import { TuxPenguinSvg } from './SwissUI';
import { applyTheme, toggleGridInspector } from '@/lib/easterEggs';
import TuxRunnerGame from './TuxRunnerGame';

interface TerminalEntry {
  id: number;
  command?: string;
  lines: string[];
  accent?: 'normal' | 'cobalt' | 'red';
}

const LinuxEasterEggs = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [runnerOpen, setRunnerOpen] = useState(false);
  const [gridDebug, setGridDebug] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 0,
      lines: [
        'IRFAN-OS // SYS.01 (tty1) — Kernel 6.12.0-swiss',
        'Type `help` for commands, `neofetch` for specs, `play` for Tux Runner, or `exit`.',
      ],
      accent: 'cobalt',
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const navigate = useNavigate();

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 4200);
  };

  useEffect(() => {
    const onOpenTerminal = () => setTerminalOpen(true);
    const onOpenRunner = () => setRunnerOpen(true);
    const onTuxToast = (e: Event) => {
      const custom = e as CustomEvent<string>;
      showToast(custom.detail);
    };
    const onToggleGrid = () => {
      setGridDebug((prev) => {
        const next = !prev;
        showToast(
          next
            ? 'KERNEL_DEBUG: 12-COL SWISS GRID ENABLED'
            : 'KERNEL_DEBUG: OVERLAY DISABLED'
        );
        return next;
      });
    };

    window.addEventListener('irfan-open-terminal', onOpenTerminal);
    window.addEventListener('irfan-open-runner', onOpenRunner);
    window.addEventListener('irfan-tux-toast', onTuxToast);
    window.addEventListener('irfan-toggle-grid', onToggleGrid);

    return () => {
      window.removeEventListener('irfan-open-terminal', onOpenTerminal);
      window.removeEventListener('irfan-open-runner', onOpenRunner);
      window.removeEventListener('irfan-tux-toast', onTuxToast);
      window.removeEventListener('irfan-toggle-grid', onToggleGrid);
    };
  }, []);

  useEffect(() => {
    const konami = [
      'ArrowUp',
      'ArrowUp',
      'ArrowDown',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'ArrowLeft',
      'ArrowRight',
      'b',
      'a',
    ];
    let konamiIdx = 0;
    let typedBuffer = '';

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }

      if (e.key === 'Escape' && terminalOpen) {
        setTerminalOpen(false);
        return;
      }

      if (isTyping || runnerOpen) return;

      if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }

      if (e.key.toLowerCase() === konami[konamiIdx].toLowerCase()) {
        konamiIdx++;
        if (konamiIdx === konami.length) {
          konamiIdx = 0;
          setGridDebug((prev) => !prev);
          showToast('KONAMI ACCEPTED: PENGUIN SCOUTS DEPLOYED');
        }
      } else {
        konamiIdx = 0;
      }

      if (e.key.length === 1) {
        typedBuffer = (typedBuffer + e.key.toLowerCase()).slice(-3);
        if (typedBuffer === 'tux') {
          typedBuffer = '';
          setGridDebug((prev) => !prev);
          showToast('TUX MODE TOGGLED — ALL GRID LINES INTENTIONAL');
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [terminalOpen, runnerOpen]);

  useEffect(() => {
    if (terminalOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [terminalOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const cmd = trimmed.toLowerCase();

    const append = (lines: string[], accent: TerminalEntry['accent'] = 'normal') => {
      setHistory((prev) => [
        ...prev,
        { id: Date.now() + Math.random(), command: trimmed, lines, accent },
      ]);
    };

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    if (cmd === 'exit' || cmd === 'quit') {
      setTerminalOpen(false);
      return;
    }
    if (cmd === 'play' || cmd === 'game' || cmd === 'tux_run.sh') {
      setTerminalOpen(false);
      setRunnerOpen(true);
      return;
    }
    if (cmd === 'help') {
      append([
        'Available commands:',
        '  whoami          — Identity & current roles',
        '  neofetch        — Tux system info & tech stack',
        '  uname -a        — Kernel version',
        '  ls projects     — List P.01–P.05 builds',
        '  cat motto       — Core philosophy',
        '  theme light|dark— Switch editorial theme',
        '  grid            — Toggle 12-col Swiss grid debug overlay',
        '  play            — Launch TUX_RUN.SH penguin runner game',
        '  sudo hire       — Check availability',
        '  404             — Visit Penguin Scout 404 page',
        '  clear | exit    — Clear buffer or close tty1',
      ]);
      return;
    }
    if (cmd === 'whoami') {
      append([
        'Irfan IR — Bengaluru, India (12.97°N, 77.59°E)',
        'GTM Engineering Intern @ TripleDart | Co-Founder @ PetOlife',
        'Scope: Product, GTM Engineering, Backend Systems, Linux/Docker.',
      ]);
      return;
    }
    if (cmd === 'uname -a' || cmd === 'uname') {
      append([
        'Linux curiosity 6.12.0-swiss-brutalist #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux',
      ]);
      return;
    }
    if (cmd === 'neofetch' || cmd === 'tux') {
      append(
        [
          '    .--.       irfan@irfan.qzz.io',
          '   |o_o |      ------------------',
          '   |:_/ |      OS: CuriosityOS (Swiss Grid Ed.)',
          '  //   \\ \\     Host: Bengaluru, IN',
          ' (|     | )    Roles: GTM Eng @ TripleDart / Co-Founder @ PetOlife',
          "/'\\_   _/`\\    Stack: Python, FastAPI, Docker, Linux, React",
          '\\___)=(___/    Uptime: Always Curious',
        ],
        'cobalt'
      );
      return;
    }
    if (cmd === 'ls' || cmd === 'ls projects' || cmd === 'projects') {
      append(
        portfolioData.projects.items.map(
          (p) => `${p.id}  [${p.status.toUpperCase()}]  ${p.title} -> ${p.link}`
        )
      );
      return;
    }
    if (cmd === 'cat motto' || cmd === 'cat philosophy.txt' || cmd === 'motto') {
      append(['"Curiosity drives me."', 'All grid lines intentional.']);
      return;
    }
    if (cmd === 'theme dark') {
      applyTheme('dark');
      append(['Theme switched -> DARK (#0E0E0F / #4D6BFF)'], 'cobalt');
      return;
    }
    if (cmd === 'theme light') {
      applyTheme('light');
      append(['Theme switched -> LIGHT (#E9E7E1 / #0F3BDE)'], 'cobalt');
      return;
    }
    if (cmd === 'grid') {
      toggleGridInspector();
      append(['Toggled 12-column Swiss grid debug overlay.'], 'cobalt');
      return;
    }
    if (cmd.startsWith('sudo hire')) {
      append(
        [
          '[sudo] password for visitor: ********',
          'Notice: Not open to internships.',
          'Open to conversations on product, GTM engineering, and building from zero -> talk@irfan.qzz.io',
        ],
        'red'
      );
      return;
    }
    if (cmd.startsWith('sudo rm')) {
      append(['Permission denied: Swiss grid is immutable. Nice try.'], 'red');
      return;
    }
    if (cmd === '404') {
      setTerminalOpen(false);
      navigate('/lost-in-swiss-grid');
      return;
    }

    append([`bash: ${trimmed}: command not found. Try \`help\`.`], 'red');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <>
      {/* 12-Column Swiss Grid Debug Overlay + Marching Tux Easter Egg */}
      <AnimatePresence>
        {gridDebug && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-40"
            aria-hidden="true"
          >
            <div className="container mx-auto h-full grid grid-cols-4 md:grid-cols-12 gap-4 px-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-full border-x border-signal-red/25 bg-signal-red/[0.03] flex items-start justify-center pt-20 ${
                    i >= 4 ? 'hidden md:flex' : 'flex'
                  }`}
                >
                  <span className="font-mono text-[10px] bg-signal-red text-white px-1 py-0.5">
                    C{String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>

            <motion.div
              className="fixed bottom-3 left-0 flex items-center gap-2 bg-paper-surface text-ink border-[1.5px] border-ink px-2.5 py-1 shadow-hard-ink-sm"
              initial={{ x: '-120px' }}
              animate={{ x: '110vw' }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            >
              <TuxPenguinSvg className="w-6 h-6" />
              <span className="font-mono text-[10px] uppercase font-semibold">
                TUX SCOUT // GRID OK
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tux Fortune / System Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-5 right-5 z-50 max-w-sm bg-paper-surface text-ink border-2 border-ink p-3 shadow-hard-ink flex items-center gap-3"
            role="status"
            aria-live="polite"
          >
            <TuxPenguinSvg className="w-8 h-8 flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[10px] uppercase tracking-wider text-cobalt font-bold">
                SYS.TUX // FOSS DISPATCH
              </p>
              <p className="font-mono text-xs text-ink break-words">{toastMessage}</p>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="p-1 text-ink hover:text-signal-red"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Linux Terminal Modal */}
      <AnimatePresence>
        {terminalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/70 flex items-center justify-center p-4"
            onClick={() => setTerminalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 16, opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#111111] text-[#EDEBE6] border-2 border-[#EDEBE6] shadow-[8px_8px_0_#0F3BDE] overflow-hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Interactive Linux Terminal"
            >
              <div className="flex items-center justify-between px-4 py-2.5 bg-cobalt text-white border-b-2 border-[#EDEBE6]">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold">
                  <TerminalIcon className="w-4 h-4" />
                  <span>irfan@bengaluru:~ (tty1)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-signal-red inline-block border border-white/40" />
                  <button
                    type="button"
                    onClick={() => setTerminalOpen(false)}
                    className="p-0.5 hover:bg-black/20 transition-colors cursor-pointer"
                    aria-label="Close terminal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                ref={scrollRef}
                className="p-4 h-80 overflow-y-auto font-mono text-xs sm:text-sm space-y-3"
                onClick={() => inputRef.current?.focus()}
              >
                {history.map((entry) => (
                  <div key={entry.id} className="space-y-1">
                    {entry.command && (
                      <div className="flex items-center gap-2 text-[#EDEBE6]">
                        <span className="text-signal-red font-bold">$</span>
                        <span>{entry.command}</span>
                      </div>
                    )}
                    <div
                      className={`whitespace-pre-wrap leading-relaxed ${
                        entry.accent === 'cobalt'
                          ? 'text-[#7A94FF]'
                          : entry.accent === 'red'
                            ? 'text-[#FF6B5B]'
                            : 'text-[#CFCFCC]'
                      }`}
                    >
                      {entry.lines.join('\n')}
                    </div>
                  </div>
                ))}

                <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
                  <span className="text-signal-red font-bold">$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="type command (help, neofetch, play, sudo hire)..."
                    className="flex-1 bg-transparent text-[#EDEBE6] placeholder:text-[#666662] outline-none font-mono text-xs sm:text-sm"
                    aria-label="Terminal command input"
                    autoComplete="off"
                    spellCheck={false}
                  />
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Playable Tux Runner Mini-Game Easter Egg */}
      <TuxRunnerGame open={runnerOpen} onClose={() => setRunnerOpen(false)} />
    </>
  );
};

export default LinuxEasterEggs;
