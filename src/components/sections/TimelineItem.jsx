/** One job: role @ company, period/location, bullet points. */
export function TimelineItem({ item }) {
    return (
        <li className="relative pl-8">
            <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-white dark:bg-slate-950" aria-hidden="true" />
            <div className="flex flex-col gap-1">
                <h3 className="font-semibold">{item.role} · <span className="text-accent dark:text-indigo-400">{item.company}</span></h3>
                <p className="text-sm text-slate-500">{item.period} · {item.location}</p>
                <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-slate-700 dark:text-slate-300">
                    {item.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
            </div>
        </li>
    );
}
