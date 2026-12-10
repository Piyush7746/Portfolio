import { Card, TagList } from '@/components/ui';

export function SkillGroupCard({ group, items }) {
    return (
        <Card className="flex flex-col gap-3">
            <h3 className="font-semibold">{group}</h3>
            <TagList tags={items} />
        </Card>
    );
}
