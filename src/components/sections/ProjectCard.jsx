import { Link } from 'react-router';
import { Card, TagList } from '@/components/ui';
import { ProjectLinks } from './ProjectLinks';

export function ProjectCard({ project }) {
    return (
        <Card as="article" className="flex h-full flex-col gap-4 transition-shadow hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-none">
            <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-xl font-bold">
                    <Link to={`/projects/${project.slug}`} className="hover:text-accent dark:hover:text-indigo-400">{project.title}</Link>
                </h3>
                <span className="text-sm text-slate-500">{project.year}</span>
            </div>
            <p className="flex-1 text-slate-600 dark:text-slate-400">{project.summary}</p>
            <TagList tags={project.tags} />
            <ProjectLinks project={project} />
        </Card>
    );
}
