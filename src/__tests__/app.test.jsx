import { describe, it, expect, vi, beforeAll } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderRoute } from '@/test/renderRoute';
import { profile } from '@/data/profile';

beforeAll(() => {
    window.scrollTo = vi.fn();
    window.print = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
    window.matchMedia = window.matchMedia || (() => ({ matches: false, addEventListener: () => { }, removeEventListener: () => { } }));
});

describe('app', () => {
    it('renders the home page sections', async () => {
        renderRoute('/');
        expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(profile.name);
        for (const name of ['About', 'Experience', 'Selected work', 'Skills', 'Education', "Let's build something."]) {
            expect(screen.getByRole('heading', { name })).toBeInTheDocument();
        }
    });

    it('shows the spotlight project and every job', async () => {
        renderRoute('/');
        expect(await screen.findByRole('link', { name: 'ViewBid Auction Platform' })).toBeInTheDocument();
        for (const company of ['Levio', 'Bluedrop ISM', 'Ernst & Young (EY)', 'GlobalLogic', 'Accenture']) {
            expect(screen.getByText(`· ${company}`)).toBeInTheDocument();
        }
    });

    it('validates the contact form', async () => {
        renderRoute('/');
        await userEvent.click(await screen.findByRole('button', { name: 'Send message' }));
        expect(screen.getByText(/Enter your name/)).toBeInTheDocument();
        expect(screen.getByText(/Enter your email/)).toBeInTheDocument();
    });

    it('filters projects by tag', async () => {
        renderRoute('/projects');
        const filters = await screen.findByRole('group', { name: 'Filter by technology' });
        await userEvent.click(within(filters).getByRole('button', { name: 'GraphQL' }));
        expect(screen.getByRole('link', { name: 'TidyRun' })).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'RentPulse' })).not.toBeInTheDocument();
    });

    it('shows a project detail page and a 404 for unknown slugs', async () => {
        renderRoute('/projects/tidyrun');
        expect(await screen.findByRole('heading', { level: 1, name: 'TidyRun' })).toBeInTheDocument();
        renderRoute('/projects/does-not-exist');
        expect(await screen.findByText("This page doesn't exist")).toBeInTheDocument();
    });

    it('toggles dark mode', async () => {
        renderRoute('/');
        const toggle = await screen.findByRole('button', { name: /Switch to (dark|light) theme/ });
        const wasDark = document.documentElement.classList.contains('dark');
        await userEvent.click(toggle);
        expect(document.documentElement.classList.contains('dark')).toBe(!wasDark);
    });
});

describe('resume', () => {
    it('opens from the hero and shows the resume', async () => {
        renderRoute('/');
        const hero = (await screen.findByRole('heading', { level: 1 })).closest('section');
        await userEvent.click(within(hero).getByRole('link', { name: 'View resume →' }));
        expect(await screen.findByRole('heading', { name: 'Professional experience' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(profile.name);
    });

    it('prints from the Print / Save PDF button', async () => {
        renderRoute('/resume');
        await userEvent.click(await screen.findByRole('button', { name: 'Print / Save PDF' }));
        expect(window.print).toHaveBeenCalled();
    });
});

describe('icons', () => {
    it('every social link has a real icon (not the fallback globe)', async () => {
        const { container } = renderRoute('/');
        await screen.findByRole('heading', { level: 1 });
        expect(container.querySelector('.lucide-globe')).toBeNull();
    });
});

describe('project links', () => {
    it('shows the live site and both code repositories', async () => {
        renderRoute('/projects/tidyrun');
        await screen.findByRole('heading', { level: 1, name: 'TidyRun' });
        expect(screen.getByRole('link', { name: 'Live site' })).toHaveAttribute('href', 'https://tidyrun-ui.vercel.app');
        expect(screen.getByRole('link', { name: 'Frontend code' })).toHaveAttribute('href', 'https://github.com/Piyush7746/TidyRun-ui');
        expect(screen.getByRole('link', { name: 'API code' })).toHaveAttribute('href', 'https://github.com/Piyush7746/TidyRun-API');
    });
});
