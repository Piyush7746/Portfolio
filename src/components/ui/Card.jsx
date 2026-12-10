import { cx } from '@/lib/cx';

export function Card({ as: Tag = 'div', className, children, ...props }) {
    return (
        <Tag className={cx('rounded-2xl border border-line bg-surface p-6 sm:p-7', className)} {...props}>
            {children}
        </Tag>
    );
}
