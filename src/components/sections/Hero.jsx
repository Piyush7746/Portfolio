import { Button, Container } from '@/components/ui';
import { StatGrid } from './StatGrid';

/** Intro: "Frontend × Leadership", name, tagline, status line, actions, stats. */
export function Hero({ profile }) {
    const [left, right] = profile.eyebrow;
    return (
        <section className="animate-rise">
            <Container className="flex flex-col items-start gap-8 pt-24 pb-20 sm:pt-32 sm:pb-24">
                <p className="font-mono text-sm uppercase tracking-[0.14em] text-accent">
                    {left} <span className="text-coral">×</span> {right}
                </p>
                <h1 className="font-display text-[length:clamp(56px,9vw,120px)] font-semibold leading-[0.95] tracking-[-0.03em]">{profile.name}</h1>
                <p className="max-w-3xl text-xl leading-relaxed text-body sm:text-[21px]">{profile.tagline}</p>
                <p className="flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.1em] text-muted">
                    <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />{profile.statusLine}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                    <Button to="/#work" size="lg">View my work →</Button>
                    <Button to="/resume" size="lg" variant="secondary">View resume →</Button>
                </div>
                <StatGrid stats={profile.stats} />
            </Container>
        </section>
    );
}
