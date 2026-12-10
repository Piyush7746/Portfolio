import { Tag } from '@/components/ui';

/** "All" + one toggle per tag. `value` null = All. */
export function TagFilter({ tags, value, onChange }) {
    return (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by technology">
            <Tag selected={!value} onClick={() => onChange(null)}>All</Tag>
            {tags.map((t) => <Tag key={t} selected={value === t} onClick={() => onChange(value === t ? null : t)}>{t}</Tag>)}
        </div>
    );
}
