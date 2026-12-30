import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, X } from 'lucide-react';
import { TuxPenguinSvg } from './SwissUI';

interface Obstacle {
  x: number;
  w: number;
  h: number;
  kind: 'docker' | 'bug';
}

const CANVAS_W = 640;
const CANVAS_H = 220;
const GROUND_Y = 180;
const TUX_X = 64;
const TUX_W = 34;
const TUX_H = 38;

const TuxRunnerGame = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('irfan-tux-hi') || '0');
    } catch {
      return 0;
    }
  });
  const [gameOver, setGameOver] = useState(false);

  const stateRef = useRef({
    y: GROUND_Y - TUX_H,
    vy: 0,
    speed: 4.8,
    score: 0,
    frame: 0,
    obstacles: [] as Obstacle[],
    spawnCooldown: 45,
    over: false,
  });

  const resetGame = useCallback(() => {
    stateRef.current = {
      y: GROUND_Y - TUX_H,
      vy: 0,
      speed: 4.8,
      score: 0,
      frame: 0,
      obstacles: [],
      spawnCooldown: 40,
      over: false,
    };
    setScore(0);
    setGameOver(false);
  }, []);

  const jump = useCallback(() => {
    const s = stateRef.current;
    if (s.over) {
      resetGame();
      return;
    }
    if (s.y >= GROUND_Y - TUX_H - 1) {
      s.vy = -10.8;
    }
  }, [resetGame]);

  useEffect(() => {
    if (!open) return;
    resetGame();
  }, [open, resetGame]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.code === 'Space' || e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, jump, onClose]);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const drawTux = (x: number, y: number, step: number) => {
      // Body
      ctx.fillStyle = '#111111';
      ctx.fillRect(x + 4, y + 8, 26, 24);
      // Head
      ctx.fillRect(x + 7, y, 20, 14);
      // Belly
      ctx.fillStyle = '#F4F2ED';
      ctx.fillRect(x + 9, y + 13, 16, 16);
      // Eyes
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x + 11, y + 4, 4, 4);
      ctx.fillRect(x + 19, y + 4, 4, 4);
      ctx.fillStyle = '#111111';
      ctx.fillRect(x + 13, y + 5, 2, 2);
      ctx.fillRect(x + 21, y + 5, 2, 2);
      // Beak
      ctx.fillStyle = '#FFB000';
      ctx.fillRect(x + 15, y + 8, 8, 4);
      // Feet alternating
      const stride = y < GROUND_Y - TUX_H - 1 ? 0 : Math.floor(step / 6) % 2 === 0 ? 2 : -2;
      ctx.fillRect(x + 7 + stride, y + 33, 8, 5);
      ctx.fillRect(x + 19 - stride, y + 33, 8, 5);
    };

    const tick = () => {
      const s = stateRef.current;

      // Background Paper + Faint Swiss Grid
      ctx.fillStyle = '#E9E7E1';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      ctx.strokeStyle = 'rgba(17,17,17,0.10)';
      ctx.lineWidth = 1;
      const offset = (s.frame * s.speed * 0.5) % 40;
      for (let gx = -offset; gx < CANVAS_W; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, CANVAS_H);
        ctx.stroke();
      }
      for (let gy = 0; gy < CANVAS_H; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(CANVAS_W, gy);
        ctx.stroke();
      }

      // Cobalt Ground Line + Red Accent Markers
      ctx.fillStyle = '#0F3BDE';
      ctx.fillRect(0, GROUND_Y, CANVAS_W, 3);

      if (!s.over) {
        s.frame += 1;
        s.vy += 0.56;
        s.y = Math.min(GROUND_Y - TUX_H, s.y + s.vy);
        s.speed = Math.min(9.5, 4.8 + s.score * 0.004);

        s.spawnCooldown -= 1;
        if (s.spawnCooldown <= 0) {
          const isDocker = Math.random() > 0.42;
          s.obstacles.push({
            x: CANVAS_W + 20,
            w: isDocker ? 30 : 24,
            h: isDocker ? 28 : 34,
            kind: isDocker ? 'docker' : 'bug',
          });
          s.spawnCooldown = 48 + Math.floor(Math.random() * 44);
        }

        s.obstacles.forEach((ob) => {
          ob.x -= s.speed;
        });
        s.obstacles = s.obstacles.filter((ob) => ob.x + ob.w > -20);

        if (s.frame % 4 === 0) {
          s.score += 1;
          setScore(s.score);
        }

        // Collision check (generous hitbox)
        for (const ob of s.obstacles) {
          const obY = GROUND_Y - ob.h;
          const hitX = TUX_X + 6 < ob.x + ob.w - 3 && TUX_X + TUX_W - 6 > ob.x + 3;
          const hitY = s.y + 4 < GROUND_Y && s.y + TUX_H - 3 > obY + 3;
          if (hitX && hitY) {
            s.over = true;
            setGameOver(true);
            setHighScore((prev) => {
              const next = Math.max(prev, s.score);
              try {
                localStorage.setItem('irfan-tux-hi', String(next));
              } catch {
                // ignore storage errors
              }
              return next;
            });
            break;
          }
        }
      }

      // Draw Obstacles
      for (const ob of s.obstacles) {
        const obY = GROUND_Y - ob.h;
        if (ob.kind === 'docker') {
          ctx.fillStyle = '#2496ED';
          ctx.fillRect(ob.x, obY, ob.w, ob.h);
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2;
          ctx.strokeRect(ob.x, obY, ob.w, ob.h);
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 9px monospace';
          ctx.fillText('DCK', ob.x + 5, obY + 18);
        } else {
          ctx.fillStyle = '#FF2E17';
          ctx.fillRect(ob.x, obY, ob.w, ob.h);
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2;
          ctx.strokeRect(ob.x, obY, ob.w, ob.h);
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 9px monospace';
          ctx.fillText('404', ob.x + 3, obY + 21);
        }
      }

      // Draw Tux
      drawTux(TUX_X, s.y, s.frame);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-ink/75 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 16, opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-surface text-foreground border-2 border-border shadow-[8px_8px_0_#FF2E17] overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Tux Runner Easter Egg Mini-Game"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-cobalt text-white border-b-2 border-border">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold">
                <TuxPenguinSvg className="w-5 h-5" />
                <span>TUX_RUN.SH // DODGE DOCKER &amp; 404s</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-0.5 hover:bg-black/20 transition-colors cursor-pointer"
                aria-label="Close game"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Score Strip */}
            <div className="px-4 py-2 bg-bg border-b border-border/30 flex items-center justify-between font-mono text-xs uppercase tracking-wider">
              <span>
                SCORE:{' '}
                <strong className="text-primary">
                  {String(score).padStart(5, '0')}
                </strong>
              </span>
              <span>
                HI:{' '}
                <strong className="text-signal-red">
                  {String(Math.max(highScore, score)).padStart(5, '0')}
                </strong>
              </span>
            </div>

            {/* Canvas Track */}
            <div className="relative bg-paper select-none">
              <canvas
                ref={canvasRef}
                width={CANVAS_W}
                height={CANVAS_H}
                onClick={jump}
                className="w-full h-auto block cursor-pointer"
              />

              {gameOver && (
                <div className="absolute inset-0 bg-ink/60 flex flex-col items-center justify-center gap-3 p-4 text-center">
                  <div className="bg-paper-surface text-ink border-2 border-ink px-5 py-4 shadow-hard-ink-sm space-y-2">
                    <p className="font-mono text-xs uppercase tracking-widest text-signal-red font-bold">
                      KERNEL PANIC // COLLISION
                    </p>
                    <p className="font-display-swiss text-2xl text-ink">
                      SCORE: {score}
                    </p>
                    <button
                      type="button"
                      onClick={resetGame}
                      className="brutal-btn px-4 py-2 bg-cobalt text-white font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reboot Tux (Space / Tap)
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Controls Hint */}
            <div className="px-4 py-2.5 bg-surface border-t border-border/25 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
              <span>SPACE / UP / TAP TO JUMP</span>
              <span>ESC TO EXIT</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TuxRunnerGame;
