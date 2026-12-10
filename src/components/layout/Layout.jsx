import { Outlet } from 'react-router';
import { useScrollToHash } from '@/hooks/useScrollToHash';
import { Header } from './Header';
import { Footer } from './Footer';

/** Shell for every page: skip link, header, page content, footer. */
export function Layout() {
    useScrollToHash();
    return (
        <div className="flex min-h-dvh flex-col">
            <a href="#main" className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
                Skip to content
            </a>
            <Header />
            <main id="main" className="flex-1 scroll-mt-24"><Outlet /></main>
            <Footer />
        </div>
    );
}
