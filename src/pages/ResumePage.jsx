import { Link } from 'react-router';
import { ArrowLeft, Printer } from 'lucide-react';
import { Button, Container } from '@/components/ui';
import { ResumeSheet } from '@/components/resume/ResumeSheet';
import { profile } from '@/data/profile';
import { resume } from '@/data/resume';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

/** The resume as a printable sheet. "Print / Save PDF" opens the browser's print dialog,
 *  where visitors can print or choose "Save as PDF". Site chrome and this toolbar are hidden in print. */
export function ResumePage() {
    useDocumentTitle('Resume');
    return (
        <Container className="flex max-w-[912px] flex-col gap-6 py-10 sm:py-14 print:max-w-none print:p-0">
            <div className="no-print flex flex-wrap items-center justify-between gap-3">
                <Link to="/" className="inline-flex min-h-11 items-center gap-2 font-semibold text-muted hover:text-ink">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to portfolio
                </Link>
                <Button onClick={() => window.print()}>
                    <Printer className="h-4 w-4" aria-hidden="true" />Print / Save PDF
                </Button>
            </div>
            <ResumeSheet profile={profile} resume={resume} />
        </Container>
    );
}
