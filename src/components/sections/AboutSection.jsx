import { Container, SectionHeading } from '@/components/ui';

/** Heading on the left, paragraphs on the right (stacked on small screens). */
export function AboutSection({ profile }) {
    return (
        <section id="about" aria-labelledby="about-heading" className="scroll-mt-20">
            <Container className="grid gap-8 border-t border-line py-20 sm:py-24 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
                <SectionHeading id="about-heading" number="01" title="About" />
                <div className="flex flex-col gap-5 text-lg leading-relaxed text-body">
                    {profile.about.map((p) => <p key={p}>{p}</p>)}
                </div>
            </Container>
        </section>
    );
}
