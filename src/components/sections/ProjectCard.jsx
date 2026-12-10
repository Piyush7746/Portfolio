import { Link } from 'react-router';
import { Card, TagList } from '@/components/ui';
import { ProjectImage } from './ProjectImage';
import { ProjectLinks } from './ProjectLinks';

export function ProjectCard({ project }) {
    return (
        <Card as="article" className="flex h-full flex-col gap-4 transition-colors hover:border-line-strong">
            <ProjectImage project={project} />
            {project.status && <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-coral">{project.status}</p>}
            <h3 className="font-display text-[28px] font-semibold">
                <Link to={`/projects/${project.slug}`} className="hover:text-accent">{project.title}</Link>
            </h3>
            <p className="flex-1 text-body">{project.summary}</p>
            <TagList tags={project.tags} />
            <ProjectLinks project={project} />
        </Card>
    );
}
