import { cx } from '@/lib/cx';

/** Small rounded label (tech stack, skills). Becomes a toggle button when `onClick` is set. */
export function Tag({ children, selected, onClick, className }) {
    const cls = cx(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium',
        selected ? 'bg-accent text-white' : 'bg-accent-soft text-accent dark:bg-indigo-500/15 dark:text-indigo-300',
        onClick && 'cursor-pointer transition-colors hover:ring-1 hover:ring-accent',
        className,
    );
    if (onClick) return <button type="button" aria-pressed={!!selected} onClick={onClick} className={cls}>{children}</button>;
    return <span className={cls}>{children}</span>;
}

export function TagList({ tags }) {
    return <div className="flex flex-wrap gap-2">{tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>;
}
