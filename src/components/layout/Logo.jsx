import { Link } from 'react-router';
import { profile } from '@/data/profile';

const initials = (name) => name.split(/\s+/).slice(0, 2).map((p) => p[0]).join('').toUpperCase();

export function Logo() {
    return (
        <Link to="/" className="flex items-center gap-2 font-bold" aria-label={`${profile.name} — home`}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-sm text-white" aria-hidden="true">{initials(profile.name)}</span>
            <span className="hidden sm:inline">{profile.name}</span>
        </Link>
    );
}
