import { Button, Section } from '@/components/ui';
import { ProjectGrid } from './ProjectGrid';

export function FeaturedProjectsSection({ projects }) {
    return (
        <Section id="projects" eyebrow="Projects" title="Selected work" intro="A few things I've built recently.">
            <ProjectGrid projects={projects} />
            <div><Button to="/projects" variant="secondary">All projects →</Button></div>
        </Section>
    );
}
