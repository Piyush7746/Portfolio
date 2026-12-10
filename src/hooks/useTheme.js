import { useCallback, useEffect, useState } from 'react';

const readSaved = () => {
    try { return localStorage.getItem('theme'); } catch { return null; }
};

/** Light/dark theme: follows the system until the visitor picks one, then remembers it. */
export function useTheme() {
    const [theme, setTheme] = useState(() => (document.documentElement.classList.contains('dark') ? 'dark' : 'light'));

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
    }, [theme]);

    // Keep following the OS setting while the visitor hasn't chosen.
    useEffect(() => {
        const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
        if (!mq) return undefined;
        const onChange = (e) => { if (!readSaved()) setTheme(e.matches ? 'dark' : 'light'); };
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    const toggle = useCallback(() => {
        setTheme((t) => {
            const next = t === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem('theme', next); } catch { /* storage blocked */ }
            return next;
        });
    }, []);

    return { theme, toggle };
}
