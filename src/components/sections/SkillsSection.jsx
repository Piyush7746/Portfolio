import { Section } from '@/components/ui';
import { SkillGroupCard } from './SkillGroupCard';
import { EducationBlock } from './EducationBlock';

export function SkillsSection({ skills, education }) {
    return (
        <Section id="skills" number="04" title="Skills">
            <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {skills.map((s) => <SkillGroupCard key={s.group} group={s.group} items={s.items} />)}
            </div>
            {education?.length > 0 && <EducationBlock education={education} />}
        </Section>
    );
}
