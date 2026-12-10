/** "04.B Education" under the skills. */
export function EducationBlock({ education }) {
    return (
        <div className="grid gap-4 border-t border-line pt-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
            <div className="flex flex-col gap-2">
                <span className="font-mono text-sm text-accent">04.B</span>
                <h3 className="font-display text-[28px] font-semibold">Education</h3>
            </div>
            <div className="flex flex-col gap-6">
                {education.map((e) => (
                    <div key={e.degree} className="flex flex-col gap-1.5">
                        <p className="text-lg font-semibold">{e.degree}</p>
                        <p className="text-muted">{e.school} · {e.period}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
