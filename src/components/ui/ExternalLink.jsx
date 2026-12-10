import { ArrowUpRight } from 'lucide-react';
import { cx } from '@/lib/cx';

/** Mono, upper-case text link that opens in a new tab, with a ↗ icon. */
export function ExternalLink({ href, children, className }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className={cx('inline-flex min-h-11 items-center gap-1 font-mono text-[13px] uppercase tracking-[0.08em] text-accent hover:underline', className)}
        >
            {children}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
    );
}
