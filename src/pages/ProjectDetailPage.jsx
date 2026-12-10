import { Link, useParams } from 'react-router';
import { ArrowLeft, Check } from 'lucide-react';
import { Container, TagList } from '@/components/ui';
import { ProjectLinks } from '@/components/sections/ProjectLinks';
import { projectBySlug } from '@/lib/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
    const { slug } = useParams();
    const project = projectBySlug(slug);
    useDocumentTitle(project?.title || 'Not found');
    if (!project) return <NotFoundPage />;

    return (
        <Container className="flex max-w-3xl flex-col gap-6 py-16">
            <Link to="/projects" className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />All projects
            </Link>
            <div className="flex flex-col gap-2">
                <span className="text-sm text-slate-500">{project.year}</span>
                <h1 className="text-4xl font-extrabold tracking-tight">{project.title}</h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">{project.summary}</p>
            </div>
            <TagList tags={project.tags} />
            <div className="flex flex-col gap-4 text-slate-700 dark:text-slate-300">
                {project.description.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ul className="flex flex-col gap-2">
                {project.highlights.map((h) => (
                    <li key={h} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 flex-none text-emerald-500" aria-hidden="true" />{h}</li>
                ))}
            </ul>
            <ProjectLinks project={project} />
        </Container>
    );
}
