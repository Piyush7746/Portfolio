import { isRouteErrorResponse, useRouteError } from 'react-router';
import { Button, Container } from '@/components/ui';

/** Shown when a route throws. */
export function ErrorPage() {
    const error = useRouteError();
    const message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : 'Something went wrong.';
    return (
        <Container className="flex flex-col items-center gap-4 py-24 text-center">
            <h1 className="text-2xl font-bold">{message}</h1>
            <Button to="/">Back home</Button>
        </Container>
    );
}
