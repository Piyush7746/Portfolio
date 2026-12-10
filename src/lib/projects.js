import { projects } from '@/data/projects';

export const featuredProjects = () => projects.filter((p) => p.featured);
export const projectBySlug = (slug) => projects.find((p) => p.slug === slug) || null;
export const allTags = () => [...new Set(projects.flatMap((p) => p.tags))].sort();
export const projectsWithTag = (tag) => (tag ? projects.filter((p) => p.tags.includes(tag)) : projects);
