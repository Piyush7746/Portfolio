/** Role · company with dates on the right, then bullets. Kept together across print page breaks where it fits. */
export function ResumeJob({ job }) {
    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 break-after-avoid">
                <h3 className="text-[15.5px] font-semibold">{job.role} · {job.company}</h3>
                <p className="text-[13px] text-[#3f4652]">{job.period} · {job.location}</p>
            </div>
            <ul className="flex list-disc flex-col gap-0.5 pl-[18px]">
                {job.points.map((p) => <li key={p} className="break-inside-avoid">{p}</li>)}
            </ul>
        </div>
    );
}
