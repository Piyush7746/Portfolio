import { SocialIcon } from './SocialIcon';

/** Row of icon links from profile.socials. */
export function SocialLinks({ links }) {
    return (
        <ul className="flex items-center gap-2">
            {links.map((s) => (
                <li key={s.label}>
                    <a
                        href={s.href}
                        target={s.href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        aria-label={s.label}
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                    >
                        <SocialIcon name={s.icon} />
                    </a>
                </li>
            ))}
        </ul>
    );
}
