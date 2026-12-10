import { Link } from 'react-router';
import { cx } from '@/lib/cx';

/** Numbered nav links ("01 About"); `vertical` for the mobile menu. `onNavigate` closes the menu. */
export function NavLinks({ links, vertical, onNavigate }) {
    return (
        <ul className={cx('flex font-mono text-[13px] uppercase tracking-[0.06em]', vertical ? 'flex-col' : 'items-center gap-6')}>
            {links.map((l) => (
                <li key={l.href}>
                    <Link
                        to={l.href}
                        onClick={onNavigate}
                        className={cx('flex min-h-11 items-center gap-2 text-muted hover:text-ink', vertical && 'py-1')}
                    >
                        {l.number && <span className="text-accent" aria-hidden="true">{l.number}</span>}
                        {l.label}
                    </Link>
                </li>
            ))}
        </ul>
    );
}
