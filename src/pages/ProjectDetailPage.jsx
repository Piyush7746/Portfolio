import { Link, useParams } from 'react-router';
import { ArrowLeft, Check } from 'lucide-react';
import { Container, TagList } from '@/components/ui';
import { ProjectImage } from '@/components/sections/ProjectImage';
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
        <Container className="flex max-w-[880px] flex-col gap-7 py-16">
            <Link to="/projects" className="inline-flex min-h-11 items-center gap-1 self-start font-mono text-[13px] uppercase tracking-[0.06em] text-muted hover:text-ink">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />All projects
            </Link>
            <div className="flex flex-col gap-3">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-coral">
                    {[project.label, project.status, project.year].filter(Boolean).join(' · ')}
                </p>
                <h1 className="font-display text-5xl font-semibold tracking-tight">{project.title}</h1>
                <p className="text-lg text-body">{project.summary}</p>
            </div>
            <ProjectImage project={project} />
            <TagList tags={project.tags} />
            <div className="flex flex-col gap-4 text-body">
                {project.description.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ul className="flex flex-col gap-2">
                {project.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-body"><Check className="mt-0.5 h-5 w-5 flex-none text-accent" aria-hidden="true" />{h}</li>
                ))}
            </ul>
            <ProjectLinks project={project} />
        </Container>
    );
}
