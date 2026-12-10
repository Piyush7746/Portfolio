import { Hero } from '@/components/sections/Hero';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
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
            <SkillsSection skills={skills} />
            <FeaturedProjectsSection projects={featuredProjects()} />
            <ExperienceSection experience={experience} />
            <ContactSection email={profile.email} />
        </>
    );
}
