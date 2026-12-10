import { Link } from 'react-router';
import { cx } from '@/lib/cx';

const VARIANTS = {
    primary: 'bg-accent text-on-accent hover:opacity-90 disabled:opacity-60',
    secondary: 'border border-line-strong text-ink hover:border-accent hover:text-accent',
    ghost: 'text-body hover:bg-raised hover:text-ink',
};
const SIZES = { sm: 'min-h-10 px-3 text-sm', md: 'min-h-11 px-5 text-[15px]', lg: 'min-h-12 px-6 text-[15px]' };

/** Button; renders a router Link for internal `to`, or an <a> for external `href`. */
export function Button({ to, href, variant = 'primary', size = 'md', className, children, ...props }) {
    const cls = cx(
        'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed',
        VARIANTS[variant], SIZES[size], className,
    );
    if (to) return <Link to={to} className={cls} {...props}>{children}</Link>;
    if (href) return <a href={href} className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" {...props}>{children}</a>;
    return <button type="button" className={cls} {...props}>{children}</button>;
}
