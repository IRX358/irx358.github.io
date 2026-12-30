export const LINUX_FORTUNES = [
  'Talk is cheap. Show me the code. — Linus Torvalds',
  'sudo apt-get install curiosity --no-install-recommends',
  'uname -a: Linux curiosity 6.12.0-swiss #1 SMP x86_64 GNU/Linux',
  'chmod +x build_from_zero.sh && ./build_from_zero.sh',
  'git commit -m "Curiosity drives me."',
  '404: Proprietary lock-in not found.',
];

export function openTerminalEgg() {
  window.dispatchEvent(new CustomEvent('irfan-open-terminal'));
}

export function openTuxRunnerEgg() {
  window.dispatchEvent(new CustomEvent('irfan-open-runner'));
}

export function triggerTuxToast(message?: string) {
  const msg =
    message || LINUX_FORTUNES[Math.floor(Math.random() * LINUX_FORTUNES.length)];
  window.dispatchEvent(new CustomEvent('irfan-tux-toast', { detail: msg }));
}

export function toggleGridInspector() {
  window.dispatchEvent(new CustomEvent('irfan-toggle-grid'));
}

export function applyTheme(mode: 'light' | 'dark') {
  const isDark = mode === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  localStorage.setItem('theme', mode);
  window.dispatchEvent(new CustomEvent('irfan-theme-change', { detail: mode }));
}
