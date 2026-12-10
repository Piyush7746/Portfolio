import { Badge } from '@/components/ui';

/** One job: dates, place and tags on the left; role · company and bullet points on the right. */
export function TimelineItem({ item }) {
    return (
        <li className="grid gap-4 border-b border-line py-10 first:pt-0 last:border-b-0 last:pb-0 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
            <div className="flex flex-col gap-1.5">
                <p className="font-mono text-[13px] uppercase text-muted">{item.period}</p>
                <p className="text-sm text-muted">{item.location}</p>
                {item.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                        {item.tags.map((t) => <Badge key={t.label} accent={t.leadership}>{t.label}</Badge>)}
                    </div>
                )}
            </div>
            <div className="flex flex-col gap-3">
                <h3 className="font-display text-2xl font-semibold sm:text-[26px]">
                    {item.role} <span className="font-normal text-muted">· {item.company}</span>
                </h3>
                <ul className="flex list-disc flex-col gap-2 pl-5 text-body marker:text-muted">
                    {item.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
            </div>
        </li>
    );
}
