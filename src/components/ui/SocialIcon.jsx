import { Mail, Globe } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

const ICONS = { github: GithubIcon, linkedin: LinkedinIcon, mail: Mail };

/** Icon for a social link (`github`, `linkedin`, `mail`); unknown names get a globe. */
export function SocialIcon({ name, className = 'h-5 w-5' }) {
    const Icon = ICONS[name] || Globe;
    return <Icon className={className} aria-hidden="true" />;
}
