import { cx } from '@/lib/cx';

/** Centered page-width column with side padding. */
export function Container({ className, children }) {
    return <div className={cx('mx-auto w-full max-w-5xl px-4 sm:px-6', className)}>{children}</div>;
}
