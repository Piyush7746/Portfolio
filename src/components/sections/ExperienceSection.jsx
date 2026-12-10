import { Section } from '@/components/ui';
import { TimelineItem } from './TimelineItem';

export function ExperienceSection({ experience }) {
    return (
        <Section id="experience" eyebrow="Experience" title="Where I've worked" className="bg-slate-50 dark:bg-slate-900/40">
            <ol className="flex flex-col gap-10 border-l border-slate-200 pl-0 dark:border-slate-800 [&>li]:-ml-[7px]">
                {experience.map((e) => <TimelineItem key={`${e.company}-${e.period}`} item={e} />)}
            </ol>
        </Section>
    );
}
