export const pt = {
  nav: {
    ariaLabel: 'Navegação principal',
    brandAriaLabel: 'Jonathan Bardança - Início',
    toggleLanguage: 'Alternar idioma entre Português e Inglês',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    downloadCV: 'Baixar currículo',
    home: 'Home',
    sobre: 'Sobre',
    tecnologias: 'Tecnologias',
    projetos: 'Projetos',
    cursos: 'Cursos',
    contato: 'Contato',
  },
  home: {
    loadingLabel: 'Carregando portfólio',
    greeting: 'Olá, eu sou',
    role: 'Desenvolvedor Full-Stack',
    description: 'Desenvolvedor de software focado em JavaScript, React e Node.js. Crio aplicações web completas com atenção a performance e UI/UX.',
    btnProjects: 'Ver projetos',
    btnContact: 'Contato',
    status: 'disponível para projetos',
    contactFormAria: 'Ir para o formulário de contato',
  },
  sobre: {
    title: 'Sobre mim',
    sectionTag: '02 / SOBRE />',
    p1Part1: 'Sou desenvolvedor de software, formado em ',
    p1Bold: 'Análise e Desenvolvimento de Sistemas',
    p1Part2: ' e no curso técnico de Programação de Jogos Digitais.',
    p2: 'Meu foco está em JavaScript, React e Node.js. Gosto de transformar ideias em interfaces claras, funcionais e bem construídas, evoluindo na prática a cada projeto.',
    badges: ['FRONT-END', 'BACK-END', 'UI/UX', 'APRENDIZADO CONTÍNUO'],
    quote: '“Cada projeto é uma nova oportunidade de aprender, resolver e criar.”',
    cards: [
      {
        num: '01',
        title: 'Desenvolvimento web',
        desc: 'Aplicações completas, da interface à API.',
      },
      {
        num: '02',
        title: 'Interfaces e experiências',
        desc: 'Layouts modernos, responsivos e intuitivos.',
      },
      {
        num: '03',
        title: 'Dados e funcionalidades',
        desc: 'Soluções organizadas com Node e PostgreSQL.',
      },
    ],
  },

  tecnologias: {
    sectionTag: '03 / Minhas ferramentas />',
    title: 'Minhas stacks mais usadas',
    subtitle: 'Explore as tecnologias que uso para criar interfaces, APIs, bancos de dados e fluxos de trabalho completos.',
    codePreviewLabel: 'EXEMPLO DE CÓDIGO',
    dockOpenLabel: 'Explorar tecnologias',
    dockCloseLabel: 'Fechar tecnologias',
    stacks: [
      {
        name: 'React',
        category: 'Front-End',
        description: 'Crio interfaces com componentes reutilizáveis, estado local e composição de elementos para manter cada tela clara e fácil de evoluir.',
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
        category: 'Linguagem Core',
        description: 'Uso JavaScript para transformar dados, controlar interações e conectar a interface a serviços assíncronos.',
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
        description: 'Construo rotas de API e serviços no servidor, organizando regras de negócio e respostas para o front-end.',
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
        category: 'Estilização',
        description: 'Monto interfaces responsivas com utilitários, estados de interação e padrões visuais consistentes entre componentes.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
        codeLanguage: 'JSX + Tailwind',
        codeFile: 'ProjectCard.jsx',
        code: `<article className="rounded-xl border border-slate-800
  bg-slate-950 p-6 transition hover:border-sky-400">
  <h2 className="text-xl font-semibold text-white">
    Meu projeto
  </h2>
</article>`,
      },
      {
        name: 'PostgreSQL',
        category: 'Banco de Dados',
        description: 'Estruturo dados relacionais e escrevo consultas com junções e filtros para recuperar informações com consistência.',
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
        category: 'Controle de Versão',
        description: 'Organizo o trabalho em branches e commits pequenos para acompanhar mudanças e manter um histórico compreensível.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
        codeLanguage: 'Shell',
        codeFile: 'terminal',
        code: `git switch -c feat/project-card
git add src/components/Projetos.jsx
git commit -m "feat: add project card"`,
      },
      {
        name: 'GitHub',
        category: 'Colaboração',
        description: 'Hospedo repositórios e colaboro usando pull requests, revisão de código, issues e automações de integração contínua.',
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
        description: 'Planejo fluxos e protótipos, organizo componentes visuais e valido espaçamentos e hierarquia antes da implementação.',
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
        category: 'Inteligência Artificial',
        description: 'Integro modelos por API para criar recursos generativos, enviar instruções e tratar respostas dentro de aplicações.',
        icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openai.svg',
        isMonochrome: true,
        codeLanguage: 'JavaScript',
        codeFile: 'generateSummary.js',
        code: `const response = await client.responses.create({
  model: 'gpt-4.1-mini',
  input: 'Resuma este projeto em três pontos.',
});

return response.output_text;`,
      },
    ],
  },

  projetos: {
    sectionTag: '04 / Trabalhos selecionados />',
    title: 'Projetos',
    tabs: {
      estudos: 'Estudos de caso',
      autorais: 'Autorais',
    },
    imagePlaceholder: '[ imagem do projeto ]',
    items: [
      {
        id: 1,
        category: 'estudos',
        title: 'Dashboard pessoal',
        description: 'Notas, listas e autenticação JWT. API REST em Node + Express com PostgreSQL.',
        tags: ['React', 'Next.js', 'Node', 'PostgreSQL'],
        link: '#',
      },
      {
        id: 2,
        category: 'estudos',
        title: 'Escritório de advocacia',
        description: 'Site institucional com foco em clareza, navegação intuitiva e contato facilitado.',
        tags: ['WordPress', 'UI/UX'],
        link: '#',
      },
      {
        id: 3,
        category: 'autorais',
        title: 'Filebox App',
        description: 'Aplicação full-stack de edição de texto segura com assistente de IA integrado.',
        tags: ['React', 'Node.js', 'Tailwind', 'PostgreSQL'],
        link: '#',
      },
      {
        id: 4,
        category: 'autorais',
        title: 'Pão da Vó Landing Page',
        description: 'Página responsiva moderna para negócio familiar de panificação artesanal.',
        tags: ['React', 'Tailwind CSS', 'Figma'],
        link: '#',
      },
    ],
  },

  experiencias: {
    sectionTag: '05 / Trajetória & Formação />',
    title: 'Experiências e Cursos',
    subtitle: 'Minha jornada acadêmica, técnica e profissional no desenvolvimento de software.',
    items: [
      {
        id: 1,
        period: '2025 - Presente',
        title: 'Análise e Desenvolvimento de Sistemas',
        institution: 'Ensino Superior',
        description: 'Foco em arquitetura de software, lógica avançada, engenharia de requisitos e desenvolvimento web full-stack.',
        side: 'left',
      },
      {
        id: 2,
        period: '2024 - 2025',
        title: 'Análise e Desenvolvimento de Sistemas',
        institution: 'Curso Técnico',
        description: 'Foco em arquitetura de software, lógica avançada, engenharia de requisitos e desenvolvimento web full-stack.',
        side: 'right',
      },
      {
        id: 3,
        period: '2026',
        title: 'Desenvolvimento Full-Stack Avançado',
        institution: 'Projetos Práticos & Especialização',
        description: 'Criação de aplicações modernas com React, Node.js, Express, PostgreSQL, Tailwind CSS e arquiteturas limpas.',
        side: 'left',
      },
    ],
  },

  contato: {
    sectionTag: '05 / FALE COMIGO',
    titleLine1: 'Tem uma ideia?',
    titleLine2: 'Vamos construir juntos.',
    description: 'Se você tem um projeto, uma vaga ou apenas quer trocar uma ideia, minha caixa de entrada está aberta.',
    emailLabel: 'E-MAIL',
    emailPrompt: 'Use o formulário para entrar em contato',
    linkedinLabel: 'LINKEDIN',
    formTitle: 'Envie uma mensagem',
    formSubtitle: 'Vou adorar saber mais sobre sua ideia.',
    nameLabel: 'Nome',
    namePlaceholder: 'Como você se chama?',
    emailInputLabel: 'E-mail',
    emailPlaceholder: 'voce@email.com',
    messageLabel: 'Mensagem',
    messagePlaceholder: 'Me conte sobre seu projeto ou oportunidade...',
    sendButton: 'Enviar mensagem',
    sendingButton: 'Enviando...',
    successMessage: 'Mensagem enviada. Obrigado pelo contato!',
    errorMessage: 'Não foi possível enviar agora. Tente novamente em instantes.',
    invalidMessage: 'Confira os campos e tente novamente.',
    requiredFieldError: 'Preencha este campo.',
    nameValidationError: 'Digite um nome com pelo menos 2 caracteres.',
    emailValidationError: 'Digite um endereço de e-mail válido.',
    messageMinValidationError: 'A mensagem precisa ter pelo menos 10 caracteres.',
    footerAuthor: 'Desenvolvido por Jonathan Bardança',
    footerRights: 'Todos os direitos reservados',
    backToTop: 'Voltar ao topo',
  },
  };
