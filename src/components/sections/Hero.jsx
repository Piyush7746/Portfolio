import { Button, Container, SocialLinks } from '@/components/ui';

/** Intro: availability badge, name, role, tagline, actions, socials. */
export function Hero({ profile }) {
    return (
        <section className="py-20 sm:py-28">
            <Container className="flex flex-col items-start gap-6">
                {profile.availability && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />{profile.availability}
                    </span>
                )}
                <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
                    Hi, I&apos;m {profile.name}.<br />
                    <span className="text-accent dark:text-indigo-400">{profile.role}.</span>
                </h1>
                <p className="max-w-xl text-lg text-slate-600 dark:text-slate-400">{profile.tagline}</p>
                <div className="flex flex-wrap gap-3">
                    <Button to="/projects" size="lg">See my work</Button>
                    <Button to="/#contact" size="lg" variant="secondary">Get in touch</Button>
                    {profile.resumeUrl && <Button href={profile.resumeUrl} size="lg" variant="ghost">Résumé</Button>}
                </div>
                <SocialLinks links={profile.socials} />
            </Container>
        </section>
    );
}
