import { cx } from '@/lib/cx';

/** Label above a control, error or hint below. `htmlFor` ties the label to the input. */
export function Field({ label, htmlFor, hint, error, className, children }) {
    return (
        <div className={cx('flex flex-col gap-1.5', className)}>
            <label htmlFor={htmlFor} className="text-sm font-semibold">{label}</label>
            {children}
            {error
                ? <span role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">{error}</span>
                : hint && <span className="text-xs text-slate-500">{hint}</span>}
        </div>
    );
}
