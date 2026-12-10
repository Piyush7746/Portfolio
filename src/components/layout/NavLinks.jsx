import { Link } from 'react-router';
import { cx } from '@/lib/cx';

/** Nav link list; `vertical` for the mobile menu. `onNavigate` closes the menu. */
export function NavLinks({ links, vertical, onNavigate }) {
    return (
        <ul className={cx('flex', vertical ? 'flex-col gap-1' : 'items-center gap-1')}>
            {links.map((l) => (
                <li key={l.href}>
                    <Link
                        to={l.href}
                        onClick={onNavigate}
                        className={cx('block rounded-lg font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white', vertical ? 'px-3 py-3' : 'px-3 py-2 text-sm')}
                    >
                        {l.label}
                    </Link>
                </li>
            ))}
        </ul>
    );
}
