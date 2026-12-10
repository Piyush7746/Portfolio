/** Row of big numbers under the hero. Tiles share 1px dividers and wrap on small screens. */
export function StatGrid({ stats }) {
    return (
        <dl className="mt-8 grid w-full grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse gap-1.5 bg-surface p-7">
                    <dt className="text-sm text-muted">{s.label}</dt>
                    <dd className="font-display text-[44px] font-semibold leading-none text-accent">{s.value}</dd>
                </div>
            ))}
        </dl>
    );
}
