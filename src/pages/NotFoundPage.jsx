import { Button, Container } from '@/components/ui';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function NotFoundPage() {
    useDocumentTitle('Not found');
    return (
        <Container className="flex flex-col items-center gap-4 py-24 text-center">
            <p className="text-6xl font-extrabold text-accent dark:text-indigo-400">404</p>
            <h1 className="text-2xl font-bold">This page doesn&apos;t exist</h1>
            <p className="text-slate-600 dark:text-slate-400">It may have moved, or the link is out of date.</p>
            <Button to="/">Back home</Button>
        </Container>
    );
}
