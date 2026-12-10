import { useEffect } from 'react';
import { useLocation } from 'react-router';

/** Scrolls to `#section` after navigation (e.g. /#contact from another page); otherwise to the top. */
export function useScrollToHash() {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (!hash) { window.scrollTo(0, 0); return; }
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' });
    }, [pathname, hash]);
}
