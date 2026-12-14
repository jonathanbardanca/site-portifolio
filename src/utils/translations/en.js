export const en = {
  nav: {
    ariaLabel: 'Main navigation',
    brandAriaLabel: 'Jonathan Bardança - Home',
    toggleLanguage: 'Switch language between Portuguese and English',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    downloadCV: 'Download CV',
    home: 'Home',
    sobre: 'About',
    tecnologias: 'Tech Stack',
    projetos: 'Projects',
    cursos: 'Education',
    contato: 'Contact',
  },
  home: {
    loadingLabel: 'Loading portfolio',
    greeting: 'Hello, I am',
    role: 'Full-Stack Developer',
    description: 'Software developer focused on JavaScript, React, and Node.js. I build full-stack web applications with a focus on performance and UI/UX.',
    btnProjects: 'View projects',
    btnContact: 'Contact',
    status: 'available for projects',
    contactFormAria: 'Go to the contact form',
  },
  sobre: {
    title: 'About me',
    sectionTag: '&lt;ABOUT /&gt;',
    p1Part1: 'I am a software developer with a degree in ',
    p1Bold: 'Systems Analysis and Development',
    p1Part2: ' and a technical course in Digital Games Programming.',
    p2: 'My focus is on JavaScript, React, and Node.js. I like to turn ideas into clear, functional, and well-built interfaces, evolving in practice with every project.',
    badges: ['FRONT-END', 'BACK-END', 'UI/UX', 'CONTINUOUS LEARNING'],
    quote: '"Each project is a new opportunity to learn, solve, and create."',
    cards: [
      {
        num: '01',
        title: 'Web development',
        desc: 'Complete applications, from interface to API.',
      },
      {
        num: '02',
        title: 'Interfaces & experiences',
        desc: 'Modern, responsive, and intuitive layouts.',
      },
      {
        num: '03',
        title: 'Data & functionality',
        desc: 'Organized solutions with Node and PostgreSQL.',
      },
    ],
  },
  tecnologias: {
    sectionTag: '03 / My tools />',
    title: 'Most used stacks',
    subtitle: 'Explore the technologies I use to build interfaces, APIs, databases, and complete development workflows.',
    codePreviewLabel: 'CODE EXAMPLE',
    dockOpenLabel: 'Explore technologies',
    dockCloseLabel: 'Close technologies',
    stacks: [
      {
        name: 'React',
        category: 'Front-End',
        description: 'I build interfaces from reusable components, local state, and composed elements so screens stay clear and easy to evolve.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
        codeLanguage: 'JSX',
        codeFile: 'ProjectList.jsx',
        code: `function ProjectList({ projects }) {
  return projects.map((project) => (
    <ProjectCard key={project.id} project={project} />
  ));
}`,
      },
      {
        name: 'JavaScript',
        category: 'Core Language',
        description: 'I use JavaScript to transform data, control interactions, and connect interfaces to asynchronous services.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
        codeLanguage: 'JavaScript',
        codeFile: 'groupProjects.js',
        code: `const projectsByYear = projects.reduce((groups, project) => {
  const year = new Date(project.createdAt).getFullYear();
  (groups[year] ??= []).push(project);
  return groups;
}, {});`,
      },
      {
        name: 'Node.js',
        category: 'Back-End',
        description: 'I build API routes and server services, organizing business rules and responses for the front end.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
        codeLanguage: 'JavaScript',
        codeFile: 'projects.route.js',
        code: `app.get('/api/projects', async (req, res) => {
  const projects = await projectService.list();
  res.json(projects);
});`,
      },
      {
        name: 'Tailwind CSS',
        category: 'Styling',
        description: 'I build responsive interfaces with utility classes, interaction states, and consistent visual patterns across components.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
        codeLanguage: 'JSX + Tailwind',
        codeFile: 'ProjectCard.jsx',
        code: `<article className="rounded-xl border border-slate-800
  bg-slate-950 p-6 transition hover:border-sky-400">
  <h2 className="text-xl font-semibold text-white">
    My project
  </h2>
</article>`,
      },
      {
        name: 'PostgreSQL',
        category: 'Database',
        description: 'I structure relational data and write joins and filters to retrieve information consistently.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
        codeLanguage: 'SQL',
        codeFile: 'published-projects.sql',
        code: `SELECT projects.title, users.name
FROM projects
JOIN users ON users.id = projects.user_id
WHERE projects.status = 'published'
ORDER BY projects.created_at DESC;`,
      },
      {
        name: 'Git',
        category: 'Version Control',
        description: 'I organize work into branches and small commits to track changes and keep a readable project history.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
        codeLanguage: 'Shell',
        codeFile: 'terminal',
        code: `git switch -c feat/project-card
git add src/components/Projetos.jsx
git commit -m "feat: add project card"`,
      },
      {
        name: 'GitHub',
        category: 'Collaboration',
        description: 'I host repositories and collaborate through pull requests, code reviews, issues, and continuous integration workflows.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
        codeLanguage: 'YAML',
        codeFile: '.github/workflows/ci.yml',
        code: `name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build`,
      },
      {
        name: 'Figma',
        category: 'UI/UX Design',
        description: 'I plan flows and prototypes, organize visual components, and check spacing and hierarchy before implementation.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
        codeLanguage: 'Design Tokens',
        codeFile: 'tokens.css',
        code: `:root {
  --color-primary: #38bdf8;
  --color-surface: #060f1f;
  --radius-card: 1rem;
  --space-section: 6rem;
}`,
      },
      {
        name: 'OpenAI',
        category: 'Artificial Intelligence',
        description: 'I integrate models through APIs to create generative features, send instructions, and process responses in applications.',
        icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openai.svg',
        isMonochrome: true,
        codeLanguage: 'JavaScript',
        codeFile: 'generateSummary.js',
        code: `const response = await client.responses.create({
  model: 'gpt-4.1-mini',
  input: 'Summarize this project in three points.',
});

return response.output_text;`,
      },
    ],
  },

  projetos: {
    sectionTag: '04 / Selected works />',
    title: 'Projects',
    tabs: {
      estudos: 'Case studies',
      autorais: 'Authorial',
    },
    imagePlaceholder: '[ project image ]',
    items: [
      {
        id: 1,
        category: 'estudos',
        title: 'Personal Dashboard',
        description: 'Notes, lists, and JWT authentication. REST API in Node + Express with PostgreSQL.',
        tags: ['React', 'Next.js', 'Node', 'PostgreSQL'],
        link: '#',
      },
      {
        id: 2,
        category: 'estudos',
        title: 'Law Firm Website',
        description: 'Institutional website focused on clarity, intuitive navigation, and easy contact.',
        tags: ['WordPress', 'UI/UX'],
        link: '#',
      },
      {
        id: 3,
        category: 'autorais',
        title: 'Filebox App',
        description: 'Full-stack secure text editing application with an integrated AI assistant.',
        tags: ['React', 'Node.js', 'Tailwind', 'PostgreSQL'],
        link: '#',
      },
      {
        id: 4,
        category: 'autorais',
        title: 'Pão da Vó Landing Page',
        description: 'Modern responsive page for an artisanal baking family business.',
        tags: ['React', 'Tailwind CSS', 'Figma'],
        link: '#',
      },
    ],
  },
  experiencias: {
    sectionTag: '05 / Journey & Education />',
    title: 'Experience & Courses',
    subtitle: 'My academic, technical, and professional journey in software development.',
    items: [
      {
        id: 1,
        period: '2025 - Present',
        title: 'Systems Analysis and Development',
        institution: 'Higher Education',
        description: 'Focus on software architecture, advanced logic, requirements engineering, and full-stack web development.',
        side: 'left',
      },
      {
        id: 2,
        period: '2024 - 2025',
        title: 'Systems Analysis and Development',
        institution: 'Technical Course',
        description: 'Building modern applications with React, Node.js, Express, PostgreSQL, Tailwind CSS, and clean architectures.',
        side: 'right',
      },
      {
        id: 3,
        period: '2026',
        title: 'Advanced Full-Stack Development',
        institution: 'Practical Projects & Specialization',
        description: 'Building modern applications with React, Node.js, Express, PostgreSQL, Tailwind CSS, and clean architectures.',
        side: 'left',
      },
    ],
  },

  contato: {
    sectionTag: '05 / GET IN TOUCH',
    titleLine1: 'Have an idea?',
    titleLine2: "Let's build together.",
    description: 'If you have a project, a job opening, or just want to chat, my inbox is open.',
    emailLabel: 'E-MAIL',
    emailPrompt: 'Use the form to get in touch',
    linkedinLabel: 'LINKEDIN',
    formTitle: 'Send a message',
    formSubtitle: "I'd love to hear more about your idea.",
    nameLabel: 'Name',
    namePlaceholder: 'What is your name?',
    emailInputLabel: 'E-mail',
    emailPlaceholder: 'you@email.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me about your project or opportunity...',
    sendButton: 'Send message',
    sendingButton: 'Sending...',
    successMessage: 'Message sent. Thanks for reaching out!',
    errorMessage: 'Could not send your message right now. Please try again shortly.',
    invalidMessage: 'Check the fields and try again.',
    requiredFieldError: 'Please fill out this field.',
    nameValidationError: 'Enter a name with at least 2 characters.',
    emailValidationError: 'Enter a valid email address.',
    messageMinValidationError: 'The message must contain at least 10 characters.',
    footerAuthor: 'Developed by Jonathan Bardança',
    footerRights: 'All rights reserved',
    backToTop: 'Back to top',
  },
};
