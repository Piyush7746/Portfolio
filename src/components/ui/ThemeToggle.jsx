import { Moon, Sun } from 'lucide-react';

/** Sun/moon button. Pure: state lives in useTheme. */
export function ThemeToggle({ theme, onToggle }) {
    const dark = theme === 'dark';
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
    );
}
