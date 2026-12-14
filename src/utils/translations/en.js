import animaisFantasticosHero from '../../assets/imagens/animais-fantasticos-hero.jpg';
import anaBeatrizTattooHero from '../../assets/imagens/ana-beatriz-tattoo-hero.jpg';
import bikcraftHero from '../../assets/imagens/bikcraft-hero.jpg';
import eldenRingGalleryHero from '../../assets/imagens/elden-ring-gallery-hero.jpg';
import forestHero from '../../assets/imagens/forest-hero.jpg';
import nossaHistoriaHero from '../../assets/imagens/nossa-historia-hero.jpg';
import siteDogsHero from '../../assets/imagens/site-dogs-hero.jpg';

export const en = {
  seo: {
    title: 'Jonathan Bardança | Software Developer',
    description: 'Portfolio of Jonathan Bardança, a software developer focused on JavaScript, React, and web development. Explore projects and education.',
  },
  nav: {
    ariaLabel: 'Main navigation',
    brandAriaLabel: 'Jonathan Bardança - Home',
    toggleLanguage: 'Switch language between Portuguese and English',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    downloadCV: 'Download CV',
    cvUnavailable: 'Resume unavailable',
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
    role: 'Software Developer',
    description: 'Software developer focused on JavaScript, React, and Tailwind CSS. I am studying Node.js and continuing to grow my web development and UI/UX skills.',
    btnProjects: 'View projects',
    btnContact: 'Contact',
    status: 'available for projects',
    contactFormAria: 'Go to the contact form',
    githubLinkLabel: 'Jonathan Bardança on GitHub',
    linkedinLinkLabel: 'Jonathan Bardança on LinkedIn',
    scrollToAboutLabel: 'Scroll to the About section',
    scrollLabel: 'SCROLL',
    profileImageAlt: 'Portrait of Jonathan Bardança, software developer',
  },
  sobre: {
    title: 'About me',
    sectionTag: '&lt;ABOUT /&gt;',
    p1Part1: 'I am a software developer with an academic background in ',
    p1Bold: 'Information Systems',
    p1Part2: '.',
    p2: 'My main focus is JavaScript, React, and Tailwind CSS. I also study Node.js, PostgreSQL, Git, GitHub, and Figma. I enjoy learning by building projects and turning ideas into clear, responsive, and functional interfaces.',
    badges: ['JAVASCRIPT', 'REACT', 'TAILWIND CSS', 'CONTINUOUS LEARNING'],
    quote: '"Each project is a new opportunity to learn, solve, and create."',
    cards: [
      {
        num: '01',
        title: 'Interfaces with React',
        desc: 'Reusable components, state, and well-organized interfaces.',
      },
      {
        num: '02',
        title: 'Styling with Tailwind CSS',
        desc: 'Responsive layouts and consistent visual patterns.',
      },
      {
        num: '03',
        title: 'Studies & tools',
        desc: 'Studying Node.js, PostgreSQL, Git, GitHub, and Figma.',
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
        description: 'I explore Node.js to build APIs and server-side services.',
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
        description: 'I explore PostgreSQL, relational databases, data modeling, and SQL queries.',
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
        description: 'I study Git to version projects, organize branches, and track changes through commits.',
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
        description: 'I use GitHub to host repositories and keep track of projects.',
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
        description: 'I study Figma to design interfaces, organize components, and create prototypes.',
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
    openProjectLabel: 'Open project',
    demoUnavailableLabel: 'Live demo not available yet',
    viewSourceLabel: 'View source code',
    items: [
      {
        id: 'barbearia-aparatus',
        category: 'estudos',
        title: 'Aparatus Barbershop',
        description: 'An application for discovering barbershops, exploring recommended and popular options, and starting an appointment booking.',
        tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
        image: 'https://raw.githubusercontent.com/jonathanbardanca/projeto-aparatus/main/public/banner.png',
        imageAlt: 'Booking banner on the Aparatus homepage.',
        repositoryLink: 'https://github.com/jonathanbardanca/projeto-aparatus',
      },
      {
        id: 'site-dogs',
        category: 'estudos',
        title: 'Dogs',
        description: 'A social network for sharing dog photos, with profiles, posts, authentication, and protected routes.',
        tags: ['React', 'React Router', 'Context API', 'Vite'],
        image: siteDogsHero,
        imageAlt: 'Full screenshot of the Site Dogs hero section.',
        imageFit: 'contain',
        repositoryLink: 'https://github.com/jonathanbardanca/site-dogs',
      },
      {
        id: 'forest',
        category: 'estudos',
        title: 'Forest',
        description: 'A fictional accommodation website showcasing homes and experiences surrounded by nature.',
        tags: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
        image: forestHero,
        imageAlt: 'Full screenshot of the Forest hero section.',
        imageFit: 'contain',
        demoLink: 'https://jonathanbardanca.github.io/Forest-site/',
        repositoryLink: 'https://github.com/jonathanbardanca/Forest-site',
      },
      {
        id: 'bikcraft',
        category: 'estudos',
        title: 'Bikcraft',
        description: 'A website for custom electric bikes, featuring product models, details, and store locations.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        image: bikcraftHero,
        imageAlt: 'Full screenshot of the Bikcraft hero section.',
        imageFit: 'contain',
        demoLink: 'https://jonathanbardanca.github.io/site-bikcraft/',
        repositoryLink: 'https://github.com/jonathanbardanca/site-bikcraft',
      },
      {
        id: 'animais-fantasticos',
        category: 'estudos',
        title: 'Fantastic Beasts',
        description: 'A themed website with interactive navigation, an image gallery, and sections built with JavaScript.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        image: animaisFantasticosHero,
        imageAlt: 'Full screenshot of the Fantastic Beasts hero section.',
        imageFit: 'contain',
        demoLink: 'https://jonathanbardanca.github.io/animais-fantasticos/',
        repositoryLink: 'https://github.com/jonathanbardanca/animais-fantasticos',
      },
      {
        id: 'ana-beatriz-tattoo',
        category: 'autorais',
        title: 'Ana Beatriz Tattoo Website',
        description: 'A portfolio and website for tattoo artist Ana Beatriz, featuring a work gallery, studio introduction, and responsive navigation.',
        tags: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
        image: anaBeatrizTattooHero,
        imageAlt: 'Full screenshot of the Ana Beatriz Tattoo hero section.',
        imageFit: 'contain',
        demoLink: 'https://ana-beatriz-tattoo.vercel.app',
        repositoryLink: 'https://github.com/jonathanbardanca/ana-beatriz-tattoo',
      },
      {
        id: 'nossa-historia',
        category: 'autorais',
        title: 'Our Story',
        description: 'A personal page created to tell a couple’s story through photographs and a heartfelt visual presentation.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        image: nossaHistoriaHero,
        imageAlt: 'Full screenshot of the Our Story hero section.',
        imageFit: 'contain',
        demoLink: 'https://jonathanbardanca.github.io/nossa-historia/',
        repositoryLink: 'https://github.com/jonathanbardanca/nossa-historia',
      },
      {
        id: 'elden-ring-gallery',
        category: 'autorais',
        title: 'Elden Ring Gallery',
        description: 'An Elden Ring themed gallery created to practice presenting images in slides.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        image: eldenRingGalleryHero,
        imageAlt: 'Full screenshot of the Elden Ring gallery hero section.',
        imageFit: 'contain',
        demoLink: 'https://jonathanbardanca.github.io/Elden-Ring-gallery-1/',
        repositoryLink: 'https://github.com/jonathanbardanca/Elden-Ring-gallery-1',
      },
      {
        id: 'react-reducer',
        category: 'autorais',
        title: 'React Reducer',
        description: 'A React exercise with a counter and interactive list for practicing state management with useReducer.',
        tags: ['React', 'JavaScript', 'useReducer', 'Vite'],
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
        imageAlt: 'React library logo.',
        imageFit: 'contain',
        imagePadding: true,
        demoLink: 'https://exercicio-react-reducer.vercel.app/',
        repositoryLink: 'https://github.com/jonathanbardanca/exercicio-react-reducer',
      },
    ],
  },
  experiencias: {
    sectionTag: '05 / Journey & Education />',
    title: 'Education & Courses',
    subtitle: 'My Information Systems education and the additional courses I have completed.',
    items: [
      {
        id: 1,
        period: 'Jan 2021 - Dec 2026',
        title: 'Information Systems',
        institution: 'Estácio · Florianópolis, Brazil',
        description: 'Undergraduate degree in Information Systems.',
        side: 'left',
      },
      {
        id: 2,
        period: 'Oct 2025',
        title: 'Complete React',
        institution: 'Origamid',
        description: 'Practice with JSX, components and props, events, hook-based state, forms, validation, and navigation with React Router.',
        side: 'right',
      },
      {
        id: 3,
        period: 'Sep 2025',
        title: 'Tailwind CSS',
        institution: 'Origamid',
        description: 'Utility classes for the box model, Grid and Flexbox, color, typography, responsive layouts, states, transitions, and animations.',
        side: 'left',
      },
      {
        id: 4,
        period: 'Feb 2025',
        title: 'UI Design',
        institution: 'Origamid',
        description: 'Creating wireframes and prototypes in Figma, working with typography, color, spacing, components, and design systems.',
        side: 'right',
      },
      {
        id: 5,
        period: 'Dec 2024',
        title: 'HTML and CSS for Beginners',
        institution: 'Origamid',
        description: 'Semantic HTML structure, CSS selectors and properties, the box model, positioning, Grid, Flexbox, and responsive layouts.',
        side: 'left',
      },
      {
        id: 6,
        period: 'Jun 2024',
        title: 'JavaScript for Beginners',
        institution: 'Curso em Vídeo',
        description: 'Variables and types, operators, conditionals, loops, functions, and page interactions through the DOM and events.',
        side: 'right',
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
