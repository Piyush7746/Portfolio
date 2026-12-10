import { Menu, X } from 'lucide-react';

export function MenuButton({ open, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-muted hover:bg-raised hover:text-ink lg:hidden"
        >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
    );
}
