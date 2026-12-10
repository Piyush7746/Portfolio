import { cx } from '@/lib/cx';

/** Label above a control, error or hint below. `htmlFor` ties the label to the input. */
export function Field({ label, htmlFor, hint, error, className, children }) {
    return (
        <div className={cx('flex flex-col gap-1.5', className)}>
            <label htmlFor={htmlFor} className="text-sm font-semibold text-ink">{label}</label>
            {children}
            {error
                ? <span role="alert" className="text-xs font-medium text-coral">{error}</span>
                : hint && <span className="text-xs text-muted">{hint}</span>}
        </div>
    );
}
