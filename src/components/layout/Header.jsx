import { useState } from 'react';
import { Container, ThemeToggle } from '@/components/ui';
import { NAV_LINKS } from '@/data/navigation';
import { useTheme } from '@/hooks/useTheme';
import { Logo } from './Logo';
import { NavLinks } from './NavLinks';
import { MenuButton } from './MenuButton';

// Parent: owns the mobile-menu and theme state; the pieces below just render.
export function Header() {
    const [open, setOpen] = useState(false);
    const { theme, toggle } = useTheme();
    const close = () => setOpen(false);

    return (
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/85">
            <Container className="flex h-16 items-center gap-4">
                <Logo />
                <nav aria-label="Main" className="ml-auto hidden md:block"><NavLinks links={NAV_LINKS} /></nav>
                <div className="ml-auto flex items-center gap-1 md:ml-0">
                    <ThemeToggle theme={theme} onToggle={toggle} />
                    <MenuButton open={open} onClick={() => setOpen((o) => !o)} />
                </div>
            </Container>
            {open && (
                <nav id="mobile-menu" aria-label="Mobile" className="border-t border-slate-200 md:hidden dark:border-slate-800">
                    <Container className="py-2"><NavLinks links={NAV_LINKS} vertical onNavigate={close} /></Container>
                </nav>
            )}
        </header>
    );
}
