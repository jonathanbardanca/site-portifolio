import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { translations } from '../utils/translations.js';
import { FloatingTechDock } from './FloatingTechDock.jsx';
import { SectionReveal } from './SectionReveal.jsx';

const syntaxTokenPattern = /(\/\/.*|`[^`]*`|'[^']*'|"[^"]*"|\b(?:async|await|const|let|var|return|function|new|from|import|export|default|if|else|true|false|null|undefined|SELECT|FROM|JOIN|ON|WHERE|ORDER|BY|DESC|name|jobs|steps|runs-on|uses|run)\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*(?=\s*\()|[{}()[\].,;:=<>+*?-])/g;

function highlightCodeLine(line, lineIndex) {
  const tokens = [];
  let cursor = 0;

  for (const match of line.matchAll(syntaxTokenPattern)) {
    const [token] = match;
    const start = match.index;
    if (start > cursor) tokens.push({ text: line.slice(cursor, start), color: 'text-slate-300' });

    let color = 'text-emerald-300';
    if (/^(\/\/|`|'|")/.test(token)) color = 'text-amber-300';
    else if (/^\d/.test(token)) color = 'text-amber-200';
    else if (/^(?:async|await|const|let|var|return|function|new|from|import|export|default|if|else|true|false|null|undefined|SELECT|FROM|JOIN|ON|WHERE|ORDER|BY|DESC)$/.test(token)) color = 'text-pink-400';
    else if (/^[{}()[\].,;:=<>+*?-]$/.test(token)) color = 'text-pink-300';
    else if (/^[A-Za-z_$][\w$]*$/.test(token)) color = 'text-emerald-300';
    tokens.push({ text: token, color });
    cursor = start + token.length;
  }

  if (cursor < line.length) tokens.push({ text: line.slice(cursor), color: 'text-slate-300' });

  return tokens.map((token, tokenIndex) => (
    <span key={`${lineIndex}-${tokenIndex}`} className={token.color}>{token.text}</span>
  ));
}

export function Tecnologias({ lang }) {
  const t = translations[lang].tecnologias;
  const [activeStackName, setActiveStackName] = useState(t.stacks[0].name);
  const activeStack = t.stacks.find((stack) => stack.name === activeStackName) ?? t.stacks[0];

  return (
    <SectionReveal
      id="tecnologias"
      aria-labelledby="tecnologias-heading"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-bg-primary px-3 py-6 sm:px-4 sm:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-[500px] w-[500px] rounded-full bg-sky-500/15 blur-[140px]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col">
        <header className="mb-3 text-center sm:mb-7">
          <span className="font-mono text-[10px] font-semibold tracking-wider text-sky-400 uppercase sm:text-xs">
            {t.sectionTag}
          </span>
          <h2
            id="tecnologias-heading"
            className="mt-1.5 font-display text-2xl font-medium tracking-tight text-white sm:mt-3 sm:text-4xl lg:text-5xl"
          >
            {t.title}
          </h2>
          <p className="mx-auto mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-400 sm:mt-3 sm:text-base">
            {t.subtitle}
          </p>
        </header>

        <div className="mx-auto w-full max-w-5xl">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeStack.name}
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-900/70 shadow-[0_20px_80px_rgba(0,0,0,0.42)] backdrop-blur-xl"
            >
              <figure className="relative overflow-hidden border-b border-slate-800/90 bg-[#050B16] p-2 sm:p-4">
                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#080E1A] shadow-[0_0_35px_rgba(56,189,248,0.08)]">
                  <div className="flex h-8 items-center justify-between border-b border-slate-800 bg-slate-900/80 px-3 sm:h-11 sm:px-5">
                    <div aria-hidden="true" className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="truncate px-3 font-mono text-[10px] text-slate-400 sm:text-xs">
                      {activeStack.codeFile}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-sky-400 sm:text-xs">
                      {activeStack.codeLanguage}
                    </span>
                  </div>

                  <div className="h-32 overflow-x-auto px-2 py-2 sm:h-56 sm:px-4 sm:py-4">
                    <pre
                      aria-label={`${t.codePreviewLabel}: ${activeStack.name}`}
                      className="w-max min-w-full font-mono text-[9px] leading-4 text-slate-200 sm:text-xs sm:leading-6"
                    >
                      <code>
                        {activeStack.code.split('\n').map((line, index) => (
                          <span key={`${activeStack.name}-${index}`} className="block whitespace-pre">
                            <span aria-hidden="true" className="mr-2 inline-block w-4 select-none text-right text-slate-600 sm:mr-4">
                              {index + 1}
                            </span>
                            {line ? highlightCodeLine(line, index) : ' '}
                          </span>
                        ))}
                      </code>
                    </pre>
                  </div>
                </div>
                <figcaption className="sr-only">
                  {t.codePreviewLabel}: {activeStack.name}
                </figcaption>
              </figure>

              <div className="flex flex-row items-center gap-3 p-3 sm:items-end sm:justify-between sm:gap-6 sm:px-6 sm:py-4">
                <div>
                  <span className="font-mono text-[9px] font-semibold tracking-[0.18em] text-sky-400 uppercase sm:text-[10px]">
                    {activeStack.category}
                  </span>
                  <h3 className="mt-0.5 font-display text-base font-semibold tracking-tight text-white sm:mt-1 sm:text-2xl">
                    {activeStack.name}
                  </h3>
                </div>
                <p className="line-clamp-3 min-h-12 flex-1 text-[10px] leading-snug text-slate-300 sm:min-h-12 sm:max-w-3xl sm:text-right sm:text-sm sm:leading-relaxed">
                  {activeStack.description}
                </p>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="mt-1 sm:mt-6">
            <FloatingTechDock
              stacks={t.stacks}
              activeStackName={activeStack.name}
              openLabel={t.dockOpenLabel}
              onSelect={setActiveStackName}
            />
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
