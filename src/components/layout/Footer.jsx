import { Container, SocialLinks } from '@/components/ui';
import { profile } from '@/data/profile';

export function Footer() {
    return (
        <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
            <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                <p className="text-sm text-slate-500">© {new Date().getFullYear()} {profile.name}. Built with React.</p>
                <SocialLinks links={profile.socials} />
            </Container>
        </footer>
    );
}
