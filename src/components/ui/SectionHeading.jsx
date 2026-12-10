/** "01" + big title (+ optional intro). `number` or `eyebrow` sits above the title in mono. */
export function SectionHeading({ id, number, eyebrow, title, intro, as: Heading = 'h2' }) {
    const kicker = number || eyebrow;
    return (
        <div className="flex max-w-3xl flex-col gap-2">
            {kicker && <span className="font-mono text-sm text-accent">{kicker}</span>}
            <Heading id={id} className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-[44px]">{title}</Heading>
            {intro && <p className="text-lg text-body">{intro}</p>}
        </div>
    );
}
