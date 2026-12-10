// ✏️ Work history for the home page, newest first. `tags` with `leadership: true` show in the coral colour.
// (The printable resume has its own, fuller wording in resume.js.)
export const experience = [
    {
        company: 'Levio',
        role: 'Lead Developer',
        period: 'Sep 2024 — Present',
        location: 'Canada · Remote',
        tags: [{ label: 'Leadership', leadership: true }, { label: 'Architecture' }],
        points: [
            'Own the frontend architecture and multi-year roadmap for auction, purchaser and warehouse management apps.',
            'Set up micro-frontends that build and deploy independently on one shared TypeScript component library, documented in Storybook and styled with Tailwind CSS.',
            'Built real-time bidding with WebSockets and webhooks, and Node.js/Express microservices with REST and GraphQL endpoints secured by JWT.',
            'Put the testing strategy in place: Jest and React Testing Library, plus Cypress end-to-end tests in CI.',
            'Mentor engineers through code reviews, architecture sessions and pair programming; run sprint planning.',
        ],
    },
    {
        company: 'Bluedrop ISM',
        role: 'Frontend Developer',
        period: 'Jun 2022 — Sep 2024',
        location: "St. John's, NL",
        tags: [{ label: 'Frontend' }],
        points: [
            'Introduced TanStack Query to replace hand-rolled Redux fetching, bringing caching, background refetching and simpler loading states.',
            'Helped migrate legacy screens to a micro-frontend architecture so teams could release without waiting on each other.',
            'Built reusable components in Storybook with SCSS and BEM, and kept the UI WCAG compliant.',
            'Integrated GraphQL and REST APIs, fetching only the fields each screen needs.',
        ],
    },
    {
        company: 'Ernst & Young (EY)',
        role: 'Technical Manager',
        period: 'Apr 2021 — Mar 2022',
        location: 'Gurugram, India',
        tags: [{ label: 'Leadership', leadership: true }],
        points: [
            'Led multi-million-dollar digital transformation projects from technical strategy through implementation.',
            'Designed scalable MERN-stack applications (MongoDB, Express, React, Node.js) with Redux.',
            'Managed a team of ten engineers: code reviews, architecture guidance and mentoring.',
            'Wrote technical solutions for RFP responses and client proposals.',
        ],
    },
    {
        company: 'GlobalLogic',
        role: 'Consultant',
        period: 'Mar 2017 — Mar 2021',
        location: 'Noida, India',
        tags: [{ label: 'Leadership', leadership: true }, { label: 'Full-stack' }],
        points: [
            'Managed a team of five developers delivering full-stack apps for medical, analytics, LMS and finance clients with React, Vue.js, Angular, Node.js and MongoDB.',
            'Built Angular applications using RxJS for asynchronous data streams and component state.',
            'Ran technical mentorship programs that improved team productivity by 20%.',
        ],
    },
    {
        company: 'Accenture',
        role: 'Senior Software Engineer',
        period: 'Nov 2010 — Mar 2017',
        location: 'Gurgaon, India',
        tags: [],
        points: [
            'Developed web applications with AngularJS, ExtJS, JavaScript and Flex.',
            'Built real-time event routing with CometD for low-latency web interfaces.',
        ],
    },
];
