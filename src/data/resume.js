export const resume = {
  name: { first: 'Sai', last: 'Keerthi' },
  title: 'Senior Frontend Engineer',
  tagline: 'Crafting high-performance web experiences\nwith React, TypeScript, Next.js & Node.js',
  years: '7+',
  location: 'Phoenix, AZ',
  email: 'keerthiui76@gmail.com',
  phone: '+1-385-327-4408',
  linkedin: 'https://linkedin.com/in/saikeerthi012',
  linkedinLabel: 'linkedin.com/in/saikeerthi012',
  workAuth: 'H4 EAD',
  preference: 'Hybrid / Remote',
  education: 'B.S. Computer Science — S.R. University, 2017',

  summary: `Senior Frontend Engineer with 7+ years of experience modernizing legacy applications
    and building intuitive, responsive, and efficient web applications. I specialize in React,
    TypeScript, and Next.js with strong expertise in state management (Zustand, Redux, Context API),
    RESTful API integration, and scalable data flow architectures. I thrive working closely with
    UI/UX designers and backend engineers to deliver high-availability, user-centric systems.`,

  stats: [
    { num: '7+', label: 'Years of experience' },
    { num: '4',  label: 'Enterprise companies' },
    { num: '20+', label: 'Technologies mastered' },
  ],

  experience: [
    {
      company: 'Verizon',
      role: 'Senior Front-End Developer',
      period: 'Feb 2025 – Present',
      current: true,
      bullets: [
        'Led high-level design of complex frontend subsystems with emphasis on high availability and low latency',
        'Designed scalable micro-frontend-ready React architectures enabling independent feature delivery',
        'Built and maintained design-system-driven UI components using Material UI and Tailwind CSS',
        'Implemented OIDC/OAuth authentication and authorization flows for enterprise portal',
        'Integrated MSSQL + Redis for session management, caching, and CRUD operations',
        'Deployed applications via Docker containers on OpenShift with Jenkins CI/CD pipelines',
        'Monitored production performance using Splunk and Dynatrace',
      ],
      tags: ['React','TypeScript','Redux','Material UI','Tailwind CSS','OIDC/OAuth','Redis','MSSQL','Docker','OpenShift','Jenkins'],
    },
    {
      company: 'General Motors',
      role: 'Senior Front-End Developer',
      period: 'Aug 2022 – Jan 2025',
      current: false,
      bullets: [
        'Built an API portal with an interactive playground enabling users to test and onboard new services',
        'Developed a custom client dashboard automating data submission and streamlining operational workflows',
        'Designed and developed applications using Next.js leveraging SSR and static site generation',
        'Spearheaded customer-facing banking UI from Figma mockups to pixel-perfect implementation',
        'Implemented Zustand for centralized, action-based state management with persistent state',
        'Configured Webpack for code-splitting and lazy loading, significantly improving load performance',
        'Mentored junior developers; monitored apps via Splunk and ELK Stack',
      ],
      tags: ['Next.js','React','Zustand','Node.js','Material UI','Webpack','Docker','Jenkins','Figma','ELK Stack'],
    },
    {
      company: 'Infochord Technologies',
      role: 'Front-End Developer',
      period: 'Mar 2019 – Dec 2021',
      current: false,
      bullets: [
        'Developed a self-service portal for API registry management with a playground for testing APIs',
        'Designed responsive, mobile-friendly interfaces delivering seamless cross-device experiences',
        'Implemented Zustand for centralized state management and Next.js for SSR/SSG',
        'Integrated CI/CD pipelines using Jenkins and supported Docker-based cloud deployments',
        'Conducted code reviews, mentored junior devs, and monitored apps with Splunk / ELK',
      ],
      tags: ['React','Next.js','Zustand','Node.js','CSS Modules','Jenkins','Docker'],
    },
    {
      company: 'Nova Solutions',
      role: 'Application Programmer',
      period: 'Oct 2017 – Mar 2019',
      current: false,
      bullets: [
        'Created a single-page application from scratch to launch AWS instances using React and Node.js',
        'Represented data in D3.js charts (pie, bar, stacked) across a Machine Learning portal',
        'Integrated Ag-Grid with React for paginated tabular data displays',
        'Deployed and managed apps on AWS (EC2, S3, VPC) with CodePipeline and CodeDeploy',
        'Implemented TDD with Jest and Enzyme; code quality enforced via SonarLint and SonarQube',
      ],
      tags: ['React','Node.js','AWS','D3.js','Ag-Grid','Jest','Enzyme','PostgreSQL','Express.js'],
    },
  ],

  skills: [
    {
      title: 'Frontend',
      items: ['React','Next.js','TypeScript','JavaScript (ES6+)','Redux / Redux Thunk','Zustand','Context API / Hooks','Micro-Frontend Architecture','Material UI','Tailwind CSS','HTML5','CSS3 / SASS / LESS','Webpack','Code Splitting & Lazy Loading','Responsive Design','Design Systems'],
      highlight: ['React','Next.js','TypeScript','JavaScript (ES6+)'],
    },
    {
      title: 'Backend & APIs',
      items: ['Node.js','Express.js','REST APIs','OAuth2 / OIDC','Async Programming','Session Management','CRUD Operations'],
      highlight: ['Node.js','Express.js'],
    },
    {
      title: 'Databases',
      items: ['MSSQL','PostgreSQL','Redis','Data Caching'],
      highlight: [],
    },
    {
      title: 'Cloud & DevOps',
      items: ['AWS (EC2, S3, VPC)','AWS CodePipeline','AWS CodeDeploy','Docker','OpenShift','Jenkins','CI/CD Pipelines'],
      highlight: ['AWS (EC2, S3, VPC)','Docker','Jenkins'],
    },
    {
      title: 'Testing & Quality',
      items: ['Jest','React Testing Library','Enzyme','TDD','SonarQube / SonarLint','Postman'],
      highlight: ['Jest'],
    },
    {
      title: 'Monitoring & Accessibility',
      items: ['Splunk','Dynatrace','ELK Stack','Core Web Vitals','WCAG / ADA Compliance','ARIA / Semantic HTML'],
      highlight: [],
    },
  ],

  projects: [
    {
      num: '01',
      title: 'Micro-Frontend Enterprise Portal',
      desc: 'Architected a high-availability customer portal at Verizon using micro-frontend React architecture, enabling independent team deployments with zero-downtime releases. Integrated OIDC auth, Redis caching, and MSSQL database operations.',
      stack: ['React','TypeScript','Redux','OIDC','Redis','MSSQL','Docker','OpenShift'],
    },
    {
      num: '02',
      title: 'API Registry & Interactive Playground',
      desc: 'Built a developer-facing API portal at General Motors enabling teams to test APIs, onboard new services, and manage deployment environments — with a live interactive request/response playground in Next.js.',
      stack: ['Next.js','React','Node.js','Zustand','Material UI','Jenkins'],
    },
    {
      num: '03',
      title: 'Banking Customer Interface',
      desc: 'Spearheaded end-to-end development of a customer-facing banking application from Figma wireframes to production. Mobile-first responsive UI with Zustand state management and SSR via Next.js.',
      stack: ['Next.js','Zustand','Figma','Tailwind CSS','Node.js'],
    },
    {
      num: '04',
      title: 'Machine Learning Data Portal',
      desc: 'Built an ML operations portal at Nova Solutions with D3.js visualizations (pie, bar, stacked charts), Ag-Grid paginated tables, and full AWS deployment with CI/CD via CodePipeline and CodeDeploy.',
      stack: ['React','Node.js','D3.js','Ag-Grid','AWS EC2','AWS S3','Jest'],
    },
  ],
}
