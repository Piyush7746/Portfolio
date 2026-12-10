import { cx } from '@/lib/cx';

/** Centered page-width column with side padding. */
export function Container({ className, children }) {
    return <div className={cx('mx-auto w-full max-w-[1200px] px-5 sm:px-8', className)}>{children}</div>;
}
