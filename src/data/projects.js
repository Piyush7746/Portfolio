// ✏️ Projects. `slug` becomes the URL: /projects/<slug>. Set `featured: true` to show it on the home page.
// `code` lists source repositories — one or several (e.g. frontend + API).
export const projects = [
    {
        slug: 'tidyrun',
        title: 'TidyRun',
        summary: 'Book home cleaning, car detailing and junk removal with live, tax-included pricing.',
        description: [
            'A booking platform for home and auto care services. Customers configure a service, see the exact price with tax, pick a time from real availability and pay — then get reminded when it is time to rebook.',
            'Built as a Next.js front end on a GraphQL API with Supabase for auth and data.',
        ],
        highlights: ['5-step booking flow with server-priced quotes', 'Rebook reminders via scheduled jobs', 'Reusable component library with form validation'],
        tags: ['Next.js', 'React', 'GraphQL', 'Node.js', 'Supabase', 'TanStack Query'],
        liveUrl: 'https://tidyrun-ui.vercel.app',
        code: [
            { label: 'Frontend code', href: 'https://github.com/Piyush7746/TidyRun-ui' },
            { label: 'API code', href: 'https://github.com/Piyush7746/TidyRun-API' },
        ],
        year: 2026,
        featured: true,
    },
    {
        slug: 'rentpulse',
        title: 'RentPulse',
        summary: 'Property management for landlords: tenants, leases, rent payments and maintenance in one place.',
        description: [
            'A landlord dashboard covering properties, tenants, leases, payments, expenses and maintenance requests, with subscriptions and automated reminders.',
        ],
        highlights: ['Stripe subscriptions and payments', 'Lease documents and e-signatures', 'Email and SMS reminders'],
        tags: ['React', 'Vite', 'Express', 'Supabase', 'Stripe'],
        liveUrl: 'https://rentpulse-ui.vercel.app',
        code: [
            { label: 'Frontend code', href: 'https://github.com/Piyush7746/rentpulse-ui' },
            { label: 'API code', href: 'https://github.com/Piyush7746/rentpulse-api' },
        ],
        year: 2026,
        featured: true,
    },
    {
        slug: 'sample-project',
        title: 'Your next project',
        summary: 'Replace this placeholder with another project you are proud of.',
        description: ['Describe the problem, what you built, and the result.'],
        highlights: ['A key feature', 'A technical challenge you solved', 'An outcome or metric'],
        tags: ['React'],
        liveUrl: '',
        code: [],
        year: 2025,
        featured: false,
    },
];
