import { Container, SocialLinks } from '@/components/ui';
import { profile } from '@/data/profile';

export function Footer() {
    return (
        <footer className="no-print border-t border-line">
            <Container className="flex flex-col items-center justify-between gap-4 py-7 font-mono text-[13px] text-muted sm:flex-row">
                <p>© {new Date().getFullYear()} {profile.name}</p>
                <SocialLinks links={profile.socials} />
                <a href="#main" className="hover:text-ink">Back to top ↑</a>
            </Container>
        </footer>
    );
}
