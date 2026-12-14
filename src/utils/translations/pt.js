import animaisFantasticosHero from '../../assets/imagens/animais-fantasticos-hero.jpg';
import anaBeatrizTattooHero from '../../assets/imagens/ana-beatriz-tattoo-hero.jpg';
import bikcraftHero from '../../assets/imagens/bikcraft-hero.jpg';
import eldenRingGalleryHero from '../../assets/imagens/elden-ring-gallery-hero.jpg';
import forestHero from '../../assets/imagens/forest-hero.jpg';
import nossaHistoriaHero from '../../assets/imagens/nossa-historia-hero.jpg';
import siteDogsHero from '../../assets/imagens/site-dogs-hero.jpg';

export const pt = {
  seo: {
    title: 'Jonathan Bardança | Desenvolvedor de Software',
    description: 'Portfólio de Jonathan Bardança, desenvolvedor de software com foco em JavaScript, React e desenvolvimento web. Conheça projetos e formação.',
  },
  nav: {
    ariaLabel: 'Navegação principal',
    brandAriaLabel: 'Jonathan Bardança - Início',
    toggleLanguage: 'Alternar idioma entre Português e Inglês',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    downloadCV: 'Baixar currículo',
    cvUnavailable: 'Currículo indisponível',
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
    role: 'Desenvolvedor de Software',
    description: 'Desenvolvedor de software com foco em JavaScript, React e Tailwind CSS. Estudo Node.js e sigo ampliando meus conhecimentos em desenvolvimento web e UI/UX.',
    btnProjects: 'Ver projetos',
    btnContact: 'Contato',
    status: 'disponível para projetos',
    contactFormAria: 'Ir para o formulário de contato',
    githubLinkLabel: 'GitHub de Jonathan Bardança',
    linkedinLinkLabel: 'LinkedIn de Jonathan Bardança',
    scrollToAboutLabel: 'Rolar para a seção Sobre',
    scrollLabel: 'SCROLL',
    profileImageAlt: 'Retrato de Jonathan Bardança, desenvolvedor de software',
  },
  sobre: {
    title: 'Sobre mim',
    sectionTag: '02 / SOBRE />',
    p1Part1: 'Sou desenvolvedor de software, com trajetória acadêmica em ',
    p1Bold: 'Sistemas de Informação',
    p1Part2: '.',
    p2: 'Tenho me dedicado principalmente a JavaScript, React e Tailwind CSS. Também estudo Node.js, PostgreSQL, Git, GitHub e Figma. Gosto de aprender construindo projetos e transformar ideias em interfaces claras, responsivas e funcionais.',
    badges: ['JAVASCRIPT', 'REACT', 'TAILWIND CSS', 'APRENDIZADO CONTÍNUO'],
    quote: '“Cada projeto é uma nova oportunidade de aprender, resolver e criar.”',
    cards: [
      {
        num: '01',
        title: 'Interfaces com React',
        desc: 'Componentes reutilizáveis, estado e organização de interfaces.',
      },
      {
        num: '02',
        title: 'Estilização com Tailwind CSS',
        desc: 'Layouts responsivos e padrões visuais consistentes.',
      },
      {
        num: '03',
        title: 'Estudos e ferramentas',
        desc: 'Estudando Node.js, PostgreSQL, Git, GitHub e Figma.',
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
        description: 'Exploro Node.js para criar APIs e serviços no servidor.',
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
        description: 'Exploro PostgreSQL, bancos de dados relacionais, modelagem de dados e consultas SQL.',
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
        description: 'Estudo Git para versionar projetos, organizar branches e acompanhar mudanças por commits.',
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
        description: 'Uso GitHub para hospedar repositórios e acompanhar projetos.',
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
        description: 'Estudo Figma para desenhar interfaces, organizar componentes e criar protótipos.',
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
    openProjectLabel: 'Abrir projeto',
    demoUnavailableLabel: 'Demonstração ainda não disponível',
    viewSourceLabel: 'Ver código-fonte',
    items: [
      {
        id: 'barbearia-aparatus',
        category: 'estudos',
        title: 'Barbearia Aparatus',
        description: 'Aplicação para descobrir barbearias, explorar opções recomendadas e populares e iniciar um agendamento.',
        tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
        image: 'https://raw.githubusercontent.com/jonathanbardanca/projeto-aparatus/main/public/banner.png',
        imageAlt: 'Banner de agendamento usado na página inicial do Aparatus.',
        repositoryLink: 'https://github.com/jonathanbardanca/projeto-aparatus',
      },
      {
        id: 'site-dogs',
        category: 'estudos',
        title: 'Site Dogs',
        description: 'Rede social para compartilhar fotos de cães, com perfis, publicações, autenticação e rotas protegidas.',
        tags: ['React', 'React Router', 'Context API', 'Vite'],
        image: siteDogsHero,
        imageAlt: 'Captura completa do hero do projeto Site Dogs.',
        imageFit: 'contain',
        repositoryLink: 'https://github.com/jonathanbardanca/site-dogs',
      },
      {
        id: 'forest',
        category: 'estudos',
        title: 'Forest',
        description: 'Site fictício de hospedagem que apresenta casas e experiências em meio à natureza.',
        tags: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
        image: forestHero,
        imageAlt: 'Captura completa do hero do projeto Forest.',
        imageFit: 'contain',
        demoLink: 'https://jonathanbardanca.github.io/Forest-site/',
        repositoryLink: 'https://github.com/jonathanbardanca/Forest-site',
      },
      {
        id: 'bikcraft',
        category: 'estudos',
        title: 'Bikcraft',
        description: 'Site de bicicletas elétricas sob medida, com apresentação de modelos, informações de produto e lojas.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        image: bikcraftHero,
        imageAlt: 'Captura completa do hero do projeto Bikcraft.',
        imageFit: 'contain',
        demoLink: 'https://jonathanbardanca.github.io/site-bikcraft/',
        repositoryLink: 'https://github.com/jonathanbardanca/site-bikcraft',
      },
      {
        id: 'animais-fantasticos',
        category: 'estudos',
        title: 'Animais Fantásticos',
        description: 'Site temático com navegação interativa, galeria de imagens e seções construídas com JavaScript.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        image: animaisFantasticosHero,
        imageAlt: 'Captura completa do hero do projeto Animais Fantásticos.',
        imageFit: 'contain',
        demoLink: 'https://jonathanbardanca.github.io/animais-fantasticos/',
        repositoryLink: 'https://github.com/jonathanbardanca/animais-fantasticos',
      },
      {
        id: 'ana-beatriz-tattoo',
        category: 'autorais',
        title: 'Site da tatuadora Ana Beatriz',
        description: 'Portfólio e site institucional para a tatuadora Ana Beatriz, com galeria de trabalhos, apresentação do estúdio e navegação responsiva.',
        tags: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
        image: anaBeatrizTattooHero,
        imageAlt: 'Captura completa do hero do site da tatuadora Ana Beatriz.',
        imageFit: 'contain',
        demoLink: 'https://ana-beatriz-tattoo.vercel.app',
        repositoryLink: 'https://github.com/jonathanbardanca/ana-beatriz-tattoo',
      },
      {
        id: 'nossa-historia',
        category: 'autorais',
        title: 'Nossa História',
        description: 'Página pessoal criada para contar uma história a dois por meio de fotos e uma apresentação visual afetiva.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        image: nossaHistoriaHero,
        imageAlt: 'Captura completa do hero do projeto Nossa História.',
        imageFit: 'contain',
        demoLink: 'https://jonathanbardanca.github.io/nossa-historia/',
        repositoryLink: 'https://github.com/jonathanbardanca/nossa-historia',
      },
      {
        id: 'elden-ring-gallery',
        category: 'autorais',
        title: 'Elden Ring Gallery',
        description: 'Galeria temática de Elden Ring criada para praticar a apresentação de imagens em slides.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        image: eldenRingGalleryHero,
        imageAlt: 'Captura completa do hero da galeria Elden Ring.',
        imageFit: 'contain',
        demoLink: 'https://jonathanbardanca.github.io/Elden-Ring-gallery-1/',
        repositoryLink: 'https://github.com/jonathanbardanca/Elden-Ring-gallery-1',
      },
      {
        id: 'react-reducer',
        category: 'autorais',
        title: 'React Reducer',
        description: 'Exercício de React com contador e lista interativa para praticar o gerenciamento de estado com useReducer.',
        tags: ['React', 'JavaScript', 'useReducer', 'Vite'],
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
        imageAlt: 'Símbolo da biblioteca React.',
        imageFit: 'contain',
        imagePadding: true,
        demoLink: 'https://exercicio-react-reducer.vercel.app/',
        repositoryLink: 'https://github.com/jonathanbardanca/exercicio-react-reducer',
      },
    ],
  },

  experiencias: {
    sectionTag: '05 / Trajetória & Formação />',
    title: 'Formação e Cursos',
    subtitle: 'Minha formação em Sistemas de Informação e os cursos complementares que concluí.',
    items: [
      {
        id: 1,
        period: '01/2021 - 12/2026',
        title: 'Sistemas de Informação',
        institution: 'Estácio · Florianópolis/SC',
        description: 'Graduação em Sistemas de Informação.',
        side: 'left',
      },
      {
        id: 2,
        period: '10/2025',
        title: 'React Completo',
        institution: 'Origamid',
        description: 'Prática com JSX, componentes e props, eventos, estados com hooks, formulários, validação e navegação com React Router.',
        side: 'right',
      },
      {
        id: 3,
        period: '09/2025',
        title: 'Tailwind CSS',
        institution: 'Origamid',
        description: 'Uso de utilitários para box model, Grid e Flexbox, cores, tipografia, responsividade, estados, transições e animações.',
        side: 'left',
      },
      {
        id: 4,
        period: '02/2025',
        title: 'UI Design',
        institution: 'Origamid',
        description: 'Criação de wireframes e protótipos no Figma, trabalhando tipografia, cores, espaçamento, componentes e sistemas de design.',
        side: 'right',
      },
      {
        id: 5,
        period: '12/2024',
        title: 'HTML e CSS para iniciantes',
        institution: 'Origamid',
        description: 'Estrutura HTML semântica, seletores e propriedades CSS, box model, posicionamento, Grid, Flexbox e layouts responsivos.',
        side: 'left',
      },
      {
        id: 6,
        period: '06/2024',
        title: 'JavaScript para iniciantes',
        institution: 'Curso em Vídeo',
        description: 'Fundamentos de variáveis e tipos, operadores, condicionais, repetições, funções e interações com a página via DOM e eventos.',
        side: 'right',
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
