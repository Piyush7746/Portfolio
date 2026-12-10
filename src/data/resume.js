// ✏️ The printable resume at /resume. Kept separate from experience.js because a resume
// carries fuller wording than the home page. Name, email and LinkedIn come from profile.js.
export const resume = {
    title: 'Lead Frontend Developer | Senior Full-Stack Engineer',
    location: 'Oakville, Ontario, Canada',
    phone: '(709) 691-1148',
    linkedin: { label: 'linkedin.com/in/piyush-singh-frontend-specialist', href: 'https://linkedin.com/in/piyush-singh-frontend-specialist' },
    summary: 'Lead Frontend Developer with 15+ years of experience building web applications, most recently focused on React, TypeScript and large-scale frontend architecture. Led enterprise projects valued at $5M–$10M from early design through production, setting technical direction while staying hands-on in the code. Works across React, Angular and Vue.js, with deep experience in micro-frontends, TanStack Query, GraphQL and Node.js. Comfortable mentoring engineers, working with product and design, and contributing to RFPs. Uses Claude, Cursor and GitHub Copilot daily, and reviews and owns every line that ships.',
    skills: [
        ['Frameworks & Libraries', 'React (including React 19), React Hooks, Angular, Vue.js'],
        ['Languages', 'TypeScript, JavaScript (ES6+), HTML5, CSS3, SCSS'],
        ['State & Data', 'Redux, Redux Saga, TanStack Query (React Query / Vue Query), RxJS'],
        ['Styling & Design Systems', 'Tailwind CSS, Material UI, Storybook, component libraries, BEM, WCAG accessibility, Figma'],
        ['Testing & Quality', 'Jest, React Testing Library, Cypress, unit and end-to-end testing, TDD'],
        ['Architecture & Build', 'Micro-frontends, SSR, Webpack, Vite, CI/CD automation, Docker'],
        ['Backend & APIs', 'Node.js, Express.js, GraphQL, RESTful APIs, WebSockets, JWT, MongoDB, PostgreSQL'],
        ['AI-Assisted Development', 'Claude, Cursor, GitHub Copilot'],
        ['Tools & Methods', 'Git, Linux, Bash, ESLint, Prettier, Agile (Scrum), code reviews, pair programming'],
    ],
    experience: [
        {
            role: 'Lead Developer', company: 'Levio', period: 'Sep 2024 – Present', location: 'Canada (Remote)',
            points: [
                'Write and review production code in React, Redux, TypeScript, Angular, Vue.js and Node.js for auction, purchaser and warehouse management applications.',
                'Own the frontend architecture and multi-year technical roadmap, including UI architecture for availability planning and warehouse workflows.',
                'Set up a micro-frontend structure so parts of the platform build and deploy independently while sharing one component library.',
                'Built a reusable TypeScript component library documented in Storybook and styled with Tailwind CSS, plus a typed integration layer to backend services.',
                'Use TanStack Query for server state across React and Vue apps (caching, background refetching, optimistic updates for live auction data).',
                'Added real-time bidding with WebSockets and webhooks; built Node.js/Express microservices with REST and GraphQL endpoints secured by JWT.',
                'Put the testing strategy in place: Jest and React Testing Library, plus Cypress end-to-end tests in CI/CD.',
                'Work with product and design in Figma on trade-offs; mentor engineers through reviews and pair programming; run sprint planning.',
            ],
        },
        {
            role: 'Frontend Developer', company: 'Bluedrop ISM', period: 'Jun 2022 – Sep 2024', location: "St. John's, NL",
            points: [
                'Built user-facing features with React, Redux Saga, Vue.js, React Hooks, AG Grid and Material UI.',
                'Introduced TanStack Query to replace hand-rolled Redux fetching and caching, simplifying loading and error states.',
                'Integrated GraphQL and REST APIs, fetching only the fields each screen needs to keep payloads small.',
                'Helped migrate legacy screens to micro-frontends so teams could release independently.',
                'Built Storybook-documented components with SCSS and BEM; wrote Jest, RTL and Cypress tests; kept the UI WCAG compliant.',
            ],
        },
        {
            role: 'Technical Manager', company: 'Ernst & Young (EY)', period: 'Apr 2021 – Mar 2022', location: 'Gurugram, India',
            points: [
                'Led multi-million-dollar digital transformation projects from technical strategy through implementation.',
                'Designed scalable web applications on the MERN stack with Redux.',
                'Managed engineering teams: code reviews, architecture guidance and performance mentoring.',
                'Wrote technical solutions for RFP responses and client proposals.',
            ],
        },
        {
            role: 'Consultant', company: 'GlobalLogic', period: 'Mar 2017 – Mar 2021', location: 'Noida, India',
            points: [
                'Delivered full-stack applications for medical, analytics, LMS and finance clients using React, Vue.js, Angular, Node.js and MongoDB.',
                'Built Angular applications using RxJS to manage asynchronous data streams and component state.',
                'Ran technical mentorship programs that improved overall team productivity by 20%.',
            ],
        },
        {
            role: 'Senior Software Engineer', company: 'Accenture', period: 'Nov 2010 – Mar 2017', location: 'Gurgaon, India',
            points: [
                'Developed web applications using AngularJS, ExtJS, JavaScript and Flex.',
                'Built real-time event routing with CometD to support low-latency web interfaces.',
            ],
        },
    ],
    education: [
        { degree: 'Bachelor of Technology, Electronics & Communication', school: 'G.L. Bajaj Institute of Technology & Management', period: 'Mar 2006 – May 2010' },
    ],
};
