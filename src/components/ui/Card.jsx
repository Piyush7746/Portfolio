import { cx } from '@/lib/cx';

export function Card({ as: Tag = 'div', className, children, ...props }) {
    return (
        <Tag className={cx('rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900', className)} {...props}>
            {children}
        </Tag>
    );
}
