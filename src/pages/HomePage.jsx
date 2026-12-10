import { Hero } from '@/components/sections/Hero';
import { AboutSection } from '@/components/sections/AboutSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { profile } from '@/data/profile';
import { skills } from '@/data/skills';
import { experience } from '@/data/experience';
import { featuredProjects } from '@/lib/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function HomePage() {
    useDocumentTitle();
    return (
        <>
            <Hero profile={profile} />
            <AboutSection profile={profile} />
            <ExperienceSection experience={experience} />
            <FeaturedProjectsSection projects={featuredProjects()} />
            <SkillsSection skills={skills} education={profile.education} />
            <ContactSection profile={profile} />
        </>
    );
}
