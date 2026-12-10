import { ArrowUpRight } from 'lucide-react';
import { cx } from '@/lib/cx';

/** Text link that opens in a new tab, with a ↗ icon. */
export function ExternalLink({ href, children, className }) {
    return (
        <a href={href} target="_blank" rel="noreferrer" className={cx('inline-flex items-center gap-1 font-semibold text-accent hover:underline dark:text-indigo-400', className)}>
            {children}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
    );
}
