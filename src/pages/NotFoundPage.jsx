import { Button, Container } from '@/components/ui';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function NotFoundPage() {
    useDocumentTitle('Not found');
    return (
        <Container className="flex flex-col items-center gap-4 py-28 text-center">
            <p className="font-display text-7xl font-semibold text-accent">404</p>
            <h1 className="font-display text-3xl font-semibold">This page doesn&apos;t exist</h1>
            <p className="text-body">It may have moved, or the link is out of date.</p>
            <Button to="/">Back home</Button>
        </Container>
    );
}
