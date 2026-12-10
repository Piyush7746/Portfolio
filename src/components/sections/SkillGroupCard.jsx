/** Mono group name over a comma-separated list. */
export function SkillGroupCard({ group, items }) {
    return (
        <div className="flex flex-col gap-2.5">
            <h3 className="font-mono text-[13px] font-medium uppercase tracking-[0.1em] text-accent">{group}</h3>
            <p className="text-body">{items.join(', ')}</p>
        </div>
    );
}
