import { ProjectCard } from './ProjectCard';

export function ProjectGrid({ projects }) {
    if (!projects.length) return <p className="text-slate-500">No projects match that filter yet.</p>;
    return (
        <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
    );
}
