export function SectionHeading({ eyebrow, title, intro }) {
    return (
        <div className="flex max-w-2xl flex-col gap-2">
            {eyebrow && <span className="text-sm font-semibold uppercase tracking-wider text-accent dark:text-indigo-400">{eyebrow}</span>}
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
            {intro && <p className="text-slate-600 dark:text-slate-400">{intro}</p>}
        </div>
    );
}
