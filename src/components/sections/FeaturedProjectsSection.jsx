import { Button, Section } from '@/components/ui';
import { ProjectGrid } from './ProjectGrid';
import { SpotlightProject } from './SpotlightProject';

/** The spotlight project as a wide card, then the other featured projects in a grid. */
export function FeaturedProjectsSection({ projects }) {
    const spotlight = projects.find((p) => p.spotlight);
    const rest = projects.filter((p) => p !== spotlight);
    return (
        <Section id="work" number="03" title="Selected work">
            {spotlight && <SpotlightProject project={spotlight} />}
            {rest.length > 0 && <ProjectGrid projects={rest} />}
            <div><Button to="/projects" variant="secondary">All projects →</Button></div>
        </Section>
    );
}
