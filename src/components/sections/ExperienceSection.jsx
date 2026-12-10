import { Section } from '@/components/ui';
import { TimelineItem } from './TimelineItem';

export function ExperienceSection({ experience }) {
    return (
        <Section id="experience" number="02" title="Experience">
            <ol className="flex flex-col">
                {experience.map((e) => <TimelineItem key={`${e.company}-${e.period}`} item={e} />)}
            </ol>
        </Section>
    );
}
