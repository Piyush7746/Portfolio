import { useId } from 'react';
import { cx } from '@/lib/cx';
import { Field } from './Field';

const inputClass = (invalid) => cx(
    'w-full rounded-lg border bg-white px-3 py-2.5 text-[15px] placeholder:text-slate-400 focus:outline-2 focus:outline-accent dark:bg-slate-900',
    invalid ? 'border-red-500' : 'border-slate-300 dark:border-slate-700',
);

/** Field + input (or textarea with `multiline`). Spread `form.field('name')` into it. */
export function TextField({ label, hint, error, className, multiline, ...props }) {
    const id = useId();
    const Control = multiline ? 'textarea' : 'input';
    return (
        <Field label={label} htmlFor={id} hint={hint} error={error} className={className}>
            <Control id={id} aria-invalid={!!error || undefined} className={cx(inputClass(!!error), multiline && 'min-h-32 resize-y')} {...props} />
        </Field>
    );
}
