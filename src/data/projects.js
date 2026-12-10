// ✏️ Projects. `slug` becomes the URL: /projects/<slug>. `featured: true` shows it on the home page;
// `spotlight: true` makes it the large card at the top of "Selected work" (use it on one project).
// `code` lists source repositories — one or several (e.g. frontend + API). `image` lives in /public.
export const projects = [
    {
        slug: 'viewbid',
        title: 'ViewBid Auction Platform',
        label: 'Client work at Levio',
        status: 'Live',
        summary: 'A rebuild of an online auction platform: live lot-by-lot bidding for buyers, plus the purchaser and warehouse tools behind it. I lead the frontend architecture and a team of four.',
        description: [
            'ViewBid runs timed online auctions with hundreds of lots each. The rebuild covers the buyer-facing auction site and the purchaser and warehouse management apps that sit behind it.',
            'I own the frontend architecture and roadmap, and lead the team of four engineers building it.',
        ],
        highlights: [
            'Real-time bid updates over WebSockets and webhooks',
            'Independently deployed micro-frontends on one shared component library',
            'TanStack Query caching and optimistic updates for live auction data',
            'Jest, React Testing Library and Cypress running in CI',
        ],
        tags: ['React', 'TypeScript', 'TanStack Query', 'Tailwind CSS', 'Storybook', 'Node.js', 'GraphQL', 'WebSockets'],
        image: '/projects/viewbid.jpg',
        imageAlt: 'ViewBid home page showing a live 250-lot auction',
        liveUrl: 'https://viewbid.com/home',
        code: [],
        year: 2025,
        featured: true,
        spotlight: true,
    },
    {
        slug: 'tidyrun',
        title: 'TidyRun',
        status: 'Live',
        summary: "A booking site for home and auto care in St. John's, NL: deep cleaning, car detailing and dump runs. Customers see a tax-included price, pick an open slot in the next two weeks, pay by card or PayPal, and get a reminder when it's time to rebook.",
        description: [
            'A booking platform for home and auto care services. Customers configure a service, see the exact price with tax, pick a time from real availability and pay — then get reminded when it is time to rebook.',
            'Built as a Next.js front end on a GraphQL API with Supabase for auth and data.',
        ],
        highlights: ['5-step booking flow with server-priced quotes', 'Rebook reminders via scheduled jobs', 'Reusable component library with form validation'],
        tags: ['Next.js', 'React', 'GraphQL', 'TanStack Query', 'Node.js', 'Express', 'Supabase'],
        image: '/projects/tidyrun.jpg',
        imageAlt: 'TidyRun home page: home and auto care booked in 60 seconds',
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
        status: 'Live · Early access',
        summary: 'Property management for independent landlords in Canada: listings, applications, leases, rent and repairs in one dashboard, with a free portal where renters find homes, apply, sign leases and request repairs.',
        description: [
            'A landlord dashboard covering properties, tenants, leases, payments, expenses and maintenance requests, with subscriptions and automated reminders.',
        ],
        highlights: ['Stripe subscriptions and payments', 'Lease documents and e-signatures', 'Email and SMS reminders'],
        tags: ['React', 'Vite', 'Express', 'Supabase', 'Stripe'],
        image: '/projects/rentpulse.jpg',
        imageAlt: 'RentPulse home page: find a house that suits you',
        liveUrl: 'https://rentpulse-ui.vercel.app',
        code: [
            { label: 'Frontend code', href: 'https://github.com/Piyush7746/rentpulse-ui' },
            { label: 'API code', href: 'https://github.com/Piyush7746/rentpulse-api' },
        ],
        year: 2026,
        featured: true,
    },
];
