import { Moon, Sun } from 'lucide-react';

/** Sun/moon button. Pure: state lives in useTheme. */
export function ThemeToggle({ theme, onToggle }) {
    const dark = theme === 'dark';
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-muted hover:bg-raised hover:text-ink"
        >
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
    );
}
