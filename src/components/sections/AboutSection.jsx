import { MapPin } from 'lucide-react';
import { Section } from '@/components/ui';

export function AboutSection({ profile }) {
    return (
        <Section id="about" eyebrow="About" title="A bit about me">
            <div className="flex max-w-3xl flex-col gap-4 text-lg text-slate-700 dark:text-slate-300">
                {profile.about.map((p) => <p key={p}>{p}</p>)}
                <p className="flex items-center gap-2 text-base text-slate-500"><MapPin className="h-4 w-4" aria-hidden="true" />{profile.location}</p>
            </div>
        </Section>
    );
}
