import { useEffect } from 'react';
import { profile } from '@/data/profile';

/** Sets the tab title as "Page · Name" (or just the name). */
export function useDocumentTitle(title) {
    useEffect(() => {
        document.title = title ? `${title} · ${profile.name}` : `${profile.name} — ${profile.role}`;
    }, [title]);
}
