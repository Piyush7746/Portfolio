import { ExternalLink } from '@/components/ui';

/** "Live site ↗" / "Code ↗" links for a project (only the ones that exist). */
export function ProjectLinks({ project }) {
    if (!project.liveUrl && !project.repoUrl) return null;
    return (
        <div className="flex flex-wrap gap-4 text-sm">
            {project.liveUrl && <ExternalLink href={project.liveUrl}>Live site</ExternalLink>}
            {project.repoUrl && <ExternalLink href={project.repoUrl}>Code</ExternalLink>}
        </div>
    );
}
