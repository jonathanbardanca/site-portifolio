import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { translations } from '../utils/translations.js';
import { SectionReveal } from './SectionReveal.jsx';

export function Projetos({ lang }) {
  const t = translations[lang].projetos;
  const [activeTab, setActiveTab] = useState('estudos');
  const shouldReduceMotion = useReducedMotion();
  const filteredProjects = t.items.filter((item) => item.category === activeTab);

  return (
    <SectionReveal
      id="projetos"
      aria-labelledby="projetos-heading"
      className="relative bg-[#060F1F] py-24 px-4 overflow-hidden"
    >

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 h-[500px] w-[500px] rounded-full bg-sky-500/20 blur-[130px] animate-light-down"
      />

      <div className="mx-auto max-w-6xl">

        <div className="mb-10">
          <span className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
            {t.sectionTag}
          </span>
          <h2
            id="projetos-heading"
            className="mt-3 font-display text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {t.title}
          </h2>
        </div>

        <div className="mb-12 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('estudos')}
            aria-pressed={activeTab === 'estudos'}
            className={`rounded-full px-5 py-2.5 font-display text-sm font-medium transition-all duration-300 ${
              activeTab === 'estudos'
                ? 'bg-gradient-to-r from-sky-500 to-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(14,165,233,0.4)]'
                : 'border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-sky-400/40 hover:text-white'
            }`}
          >
            {t.tabs.estudos}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('autorais')}
            aria-pressed={activeTab === 'autorais'}
            className={`rounded-full px-5 py-2.5 font-display text-sm font-medium transition-all duration-300 ${
              activeTab === 'autorais'
                ? 'bg-gradient-to-r from-sky-500 to-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(14,165,233,0.4)]'
                : 'border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-sky-400/40 hover:text-white'
            }`}
          >
            {t.tabs.autorais}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={shouldReduceMotion ? false : { opacity: 0, x: index % 2 === 0 ? -88 : 88 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.72, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/40 hover:shadow-[0_0_35px_rgba(56,189,248,0.25)]">
                <div className={`relative h-64 w-full overflow-hidden ${project.imageFit === 'contain' ? 'bg-slate-950' : 'bg-gradient-to-br from-sky-600 via-sky-500 to-cyan-600'}`}>
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className={`h-full w-full ${project.imageFit === 'contain' ? 'object-contain' : 'object-cover group-hover:scale-105'} ${project.imagePadding ? 'p-16' : ''} transition-transform duration-500`}
                  />
                </div>

                <div className="flex flex-col flex-grow p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold text-white group-hover:text-sky-400 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex shrink-0 gap-2">
                      {project.demoLink ? (
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.openProjectLabel}: ${project.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-800/60 text-slate-300 transition-all duration-300 group-hover:border-sky-400 group-hover:bg-sky-500/10 group-hover:text-sky-400"
                        >
                          <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                          </svg>
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          aria-label={`${t.demoUnavailableLabel}: ${project.title}`}
                          title={t.demoUnavailableLabel}
                          className="inline-flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-xl border border-slate-800/80 bg-slate-900/40 text-slate-600 opacity-60"
                        >
                          <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                          </svg>
                        </button>
                      )}
                      <a
                        href={project.repositoryLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t.viewSourceLabel}: ${project.title}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-800/60 text-slate-300 transition-all duration-300 hover:border-sky-400 hover:bg-sky-500/10 hover:text-sky-400"
                      >
                        <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 .1.36 1.99 2.58 1.99.57 0 1.1-.08 1.56-.24.1-.73.39-1.23.7-1.51-2.48-.28-5.1-1.24-5.1-5.52 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.53.23 2.67.12 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.62 5.23-5.12 5.51.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-slate-300 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-1 font-mono text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
