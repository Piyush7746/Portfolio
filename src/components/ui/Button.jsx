import { Link } from 'react-router';
import { cx } from '@/lib/cx';

const VARIANTS = {
    primary: 'bg-accent text-white hover:bg-accent-hover disabled:opacity-60',
    secondary: 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800',
    ghost: 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
};
const SIZES = { sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2.5', lg: 'px-5 py-3 text-base' };

/** Button; renders a router Link for internal `to`, or an <a> for external `href`. */
export function Button({ to, href, variant = 'primary', size = 'md', className, children, ...props }) {
    const cls = cx('inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed', VARIANTS[variant], SIZES[size], className);
    if (to) return <Link to={to} className={cls} {...props}>{children}</Link>;
    if (href) return <a href={href} className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" {...props}>{children}</a>;
    return <button type="button" className={cls} {...props}>{children}</button>;
}
