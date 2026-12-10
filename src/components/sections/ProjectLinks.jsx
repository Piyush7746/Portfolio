import { ExternalLink } from '@/components/ui';

/** "Live site ↗" plus one link per code repository (only the ones that exist). */
export function ProjectLinks({ project }) {
    const code = project.code || [];
    if (!project.liveUrl && !code.length) return null;
    return (
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {project.liveUrl && <ExternalLink href={project.liveUrl}>Live site</ExternalLink>}
            {code.map((c) => <ExternalLink key={c.href} href={c.href}>{c.label}</ExternalLink>)}
        </div>
    );
}
