import { cx } from '@/lib/cx';
import { Container } from './Container';
import { SectionHeading } from './SectionHeading';

/** Page section with an anchor id, a heading and content. */
export function Section({ id, eyebrow, title, intro, className, children }) {
    return (
        <section id={id} className={cx('scroll-mt-20 py-16 sm:py-20', className)}>
            <Container className="flex flex-col gap-10">
                <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
                {children}
            </Container>
        </section>
    );
}
