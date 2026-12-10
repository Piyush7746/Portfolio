import { cx } from '@/lib/cx';

/** Small mono chip (tech stack, skills). Becomes a toggle button when `onClick` is set. */
export function Tag({ children, selected, onClick, className }) {
    const cls = cx(
        'inline-flex items-center rounded px-2.5 py-1 font-mono text-xs',
        selected ? 'bg-accent text-on-accent' : 'bg-raised text-body',
        onClick && 'min-h-9 cursor-pointer transition-colors hover:ring-1 hover:ring-accent',
        className,
    );
    if (onClick) return <button type="button" aria-pressed={!!selected} onClick={onClick} className={cls}>{children}</button>;
    return <span className={cls}>{children}</span>;
}

export function TagList({ tags }) {
    return <div className="flex flex-wrap gap-1.5">{tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>;
}

/** Outlined upper-case label on a job (LEADERSHIP, FRONTEND…). `accent` draws it in coral. */
export function Badge({ children, accent }) {
    return (
        <span className={cx('inline-flex rounded border px-2 py-1 font-mono text-[11px] uppercase tracking-[0.08em]', accent ? 'border-coral text-coral' : 'border-line-strong text-muted')}>
            {children}
        </span>
    );
}
