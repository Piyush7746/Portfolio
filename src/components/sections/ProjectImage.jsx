/** Project screenshot at 16:10, cropped from the top. Renders nothing when the project has no image. */
export function ProjectImage({ project }) {
    if (!project.image) return null;
    return (
        <img
            src={project.image}
            alt={project.imageAlt || `${project.title} screenshot`}
            loading="lazy"
            className="block aspect-[16/10] w-full rounded-xl border border-line object-cover object-top"
        />
    );
}
