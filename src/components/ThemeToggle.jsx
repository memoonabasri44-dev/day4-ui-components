import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="relative w-16 h-8 rounded-full border border-[var(--border)] bg-[var(--panel)] flex items-center px-1 cursor-pointer transition-colors"
    >
      <span className="font-mono text-[9px] absolute left-2 text-[var(--muted)]">L</span>
      <span className="font-mono text-[9px] absolute right-2 text-[var(--muted)]">D</span>
      <span
        className={`w-6 h-6 rounded-full bg-[var(--amber)] shadow-md transition-transform duration-200 ease-out ${
          isDark ? 'translate-x-8' : 'translate-x-0'
        }`}
      />
    </button>
  );
}
