import { Menu, X } from 'lucide-react';

export function MenuButton({ open, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-slate-100 md:hidden dark:hover:bg-slate-800"
        >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
    );
}
