import { cx } from '@/lib/cx';
import { Container } from './Container';
import { SectionHeading } from './SectionHeading';

/** Numbered page section with an anchor id, a top rule, a heading and content. */
export function Section({ id, number, eyebrow, title, intro, className, children }) {
    return (
        <section id={id} aria-labelledby={id ? `${id}-heading` : undefined} className={cx('scroll-mt-20', className)}>
            <Container className="flex flex-col gap-12 border-t border-line py-20 sm:py-24">
                <SectionHeading id={id ? `${id}-heading` : undefined} number={number} eyebrow={eyebrow} title={title} intro={intro} />
                {children}
            </Container>
        </section>
    );
}
