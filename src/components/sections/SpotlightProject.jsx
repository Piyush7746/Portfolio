import { Link } from 'react-router';
import { Card, TagList } from '@/components/ui';
import { ProjectImage } from './ProjectImage';
import { ProjectLinks } from './ProjectLinks';

/** Wide card: screenshot on one side, label, title, summary, highlights, stack and links on the other. */
export function SpotlightProject({ project }) {
    return (
        <Card as="article" className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:p-8">
            <ProjectImage project={project} />
            <div className="flex flex-col gap-4">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-coral">
                    Featured{project.label && ` · ${project.label}`}{project.status && ` · ${project.status}`}
                </p>
                <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-[34px]">
                    <Link to={`/projects/${project.slug}`} className="hover:text-accent">{project.title}</Link>
                </h3>
                <p className="text-body">{project.summary}</p>
                {project.highlights?.length > 0 && (
                    <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[15px] text-body marker:text-muted">
                        {project.highlights.map((h) => <li key={h}>{h}</li>)}
                    </ul>
                )}
                <TagList tags={project.tags} />
                <ProjectLinks project={project} />
            </div>
        </Card>
    );
}
