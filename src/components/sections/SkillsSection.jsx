import { Section } from '@/components/ui';
import { SkillGroupCard } from './SkillGroupCard';

export function SkillsSection({ skills }) {
    return (
        <Section id="skills" eyebrow="Skills" title="What I work with" className="bg-slate-50 dark:bg-slate-900/40">
            <div className="grid gap-4 sm:grid-cols-2">
                {skills.map((s) => <SkillGroupCard key={s.group} group={s.group} items={s.items} />)}
            </div>
        </Section>
    );
}
