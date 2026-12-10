import { useSearchParams } from 'react-router';
import { Container, SectionHeading } from '@/components/ui';
import { ProjectGrid } from '@/components/sections/ProjectGrid';
import { TagFilter } from '@/components/sections/TagFilter';
import { allTags, projectsWithTag } from '@/lib/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

// The selected tag lives in the URL (?tag=React) so filtered views can be shared.
export function ProjectsPage() {
    useDocumentTitle('Projects');
    const [params, setParams] = useSearchParams();
    const tag = params.get('tag');
    const setTag = (t) => setParams(t ? { tag: t } : {}, { replace: true });

    return (
        <Container className="flex flex-col gap-10 py-20">
            <SectionHeading as="h1" eyebrow="Work" title="Everything I've built" intro="Filter by technology to find something specific." />
            <TagFilter tags={allTags()} value={tag} onChange={setTag} />
            <ProjectGrid projects={projectsWithTag(tag)} />
        </Container>
    );
}
