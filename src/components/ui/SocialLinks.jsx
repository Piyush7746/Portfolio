import { SocialIcon } from './SocialIcon';

/** Row of icon links from profile.socials. */
export function SocialLinks({ links }) {
    return (
        <ul className="flex items-center gap-1">
            {links.map((s) => (
                <li key={s.label}>
                    <a
                        href={s.href}
                        target={s.href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        aria-label={s.label}
                        className="flex h-11 w-11 items-center justify-center rounded-lg text-muted hover:bg-raised hover:text-ink"
                    >
                        <SocialIcon name={s.icon} />
                    </a>
                </li>
            ))}
        </ul>
    );
}
