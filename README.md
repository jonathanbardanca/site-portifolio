# Portfólio de Jonathan Bardança

Portfólio pessoal bilíngue (português e inglês) feito com React, Vite e Tailwind CSS. Apresenta projetos, tecnologias, formação e um formulário de contato com envio pelo Formspree.

## Requisitos

- Node.js compatível com a versão de Vite definida no `package-lock.json`
- npm

## Desenvolvimento

```bash
npm install
npm run dev
```

## Verificações locais

```bash
npm run lint -- --quiet
npm run build
npm run preview
```

## Estrutura

- `src/components/`: seções e componentes da interface.
- `src/utils/translations/pt.js` e `en.js`: textos, projetos, cursos e tecnologias por idioma.
- `src/assets/imagens/`: capturas dos projetos exibidas nos cartões.
- `public/`: favicon, imagem de compartilhamento, sitemap e regras para robôs de busca.

## Publicação e SEO

O projeto está preparado para publicação na Vercel. O domínio usado em canonical, Open Graph, dados estruturados, `robots.txt` e `sitemap.xml` é `jonathanbardancaportifolio.vercel.app`. Ao mudar de domínio, atualize esses arquivos antes da publicação e envie o sitemap atualizado ao Google Search Console.

Os cabeçalhos de segurança da Vercel ficam em `vercel.json`. O formulário envia os dados diretamente ao Formspree; o identificador do formulário no front-end é público por natureza. A proteção contra spam deve permanecer configurada no painel do Formspree.
