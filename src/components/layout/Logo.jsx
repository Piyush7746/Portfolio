import { Link } from 'react-router';
import { profile } from '@/data/profile';

const initials = (name) => name.split(/\s+/).slice(0, 2).map((p) => p[0].toUpperCase());

/** Two-tone monogram: first initial in the accent blue, second in coral. */
export function Logo() {
    const [first, second] = initials(profile.name);
    return (
        <Link to="/" className="flex min-h-11 items-center font-display text-[26px] font-medium tracking-[0.04em]" aria-label={`${profile.name} — home`}>
            <span className="text-accent" aria-hidden="true">{first}</span>
            <span className="text-coral" aria-hidden="true">{second}</span>
        </Link>
    );
}
