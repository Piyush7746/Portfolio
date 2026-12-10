import { useState } from 'react';
import { Link } from 'react-router';
import { Container, ThemeToggle } from '@/components/ui';
import { NAV_LINKS, RESUME_LINK } from '@/data/navigation';
import { useTheme } from '@/hooks/useTheme';
import { Logo } from './Logo';
import { NavLinks } from './NavLinks';
import { MenuButton } from './MenuButton';

const resumeClass = 'inline-flex min-h-10 items-center rounded-md border border-line-strong px-4 font-mono text-[13px] uppercase tracking-[0.06em] text-ink hover:border-accent hover:text-accent';

// Parent: owns the mobile-menu and theme state; the pieces below just render.
export function Header() {
    const [open, setOpen] = useState(false);
    const { theme, toggle } = useTheme();
    const close = () => setOpen(false);

    return (
        <header className="no-print sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
            <Container className="flex h-[72px] items-center gap-4">
                <Logo />
                <nav aria-label="Main" className="ml-auto hidden lg:block"><NavLinks links={NAV_LINKS} /></nav>
                <div className="ml-auto flex items-center gap-2 lg:ml-0">
                    <Link to={RESUME_LINK.href} className={`${resumeClass} hidden sm:inline-flex`}>{RESUME_LINK.label} →</Link>
                    <ThemeToggle theme={theme} onToggle={toggle} />
                    <MenuButton open={open} onClick={() => setOpen((o) => !o)} />
                </div>
            </Container>
            {open && (
                <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line lg:hidden">
                    <Container className="flex flex-col gap-2 py-3">
                        <NavLinks links={NAV_LINKS} vertical onNavigate={close} />
                        <Link to={RESUME_LINK.href} onClick={close} className={`${resumeClass} self-start sm:hidden`}>{RESUME_LINK.label} →</Link>
                    </Container>
                </nav>
            )}
        </header>
    );
}
