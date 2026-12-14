import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { translations } from "../utils/translations.js";

export function Header({ lang, onToggleLang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const t = translations[lang].nav;

  useEffect(() => {
    if (!menuOpen) return undefined;

    function closeOnOutsidePointer(event) {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const navItems = [
    { label: t.home, href: "#home" },
    { label: t.sobre, href: "#sobre" },
    { label: t.tecnologias, href: "#tecnologias" },
    { label: t.projetos, href: "#projetos" },
    { label: t.cursos, href: "#experiencias" },
    { label: t.contato, href: "#contato" },
  ];

  return (
    <motion.header
      ref={headerRef}
      initial={shouldReduceMotion ? false : { opacity: 0, y: -28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-0 right-0 z-100 mx-auto max-w-6xl px-4"
    >

      <nav
        aria-label={t.ariaLabel}
        className="flex items-center justify-between rounded-full border border-slate-800/80 bg-[#060C18]/70 px-6 py-3 backdrop-blur-md shadow-[0_0_25px_rgba(14,165,233,0.08)] shadow-black/30 backdrop-blur-lg"
      >

        <a
          href="#home"
          aria-label={t.brandAriaLabel}
          className="font-mono text-base font-bold tracking-tight text-white transition hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
        >
          &lt;JB <span className="text-sky-400">/&gt;</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm font-medium text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={t.toggleLanguage}
            className="cursor-pointer rounded-full border border-slate-700/80 bg-slate-900/70 px-4 py-1.5 font-mono text-xs font-medium text-slate-200 transition hover:border-sky-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <span className={lang === "pt" ? "text-sky-400 font-bold" : ""}>
              PT
            </span>
            {" / "}
            <span className={lang === "en" ? "text-sky-400 font-bold" : ""}>
              EN
            </span>
          </button>

          <a
            href="/curriculo-jonathan-bardanca.pdf"
            download
            className="rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-2 text-xs font-semibold text-slate-950 shadow-[0_0_15px_rgba(14,165,233,0.4)] transition duration-300 hover:shadow-[0_0_25px_rgba(56,189,248,0.75)] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            {t.downloadCV}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
          className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white md:hidden"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, height: "auto", y: 0, scale: 1 }}
            exit={{ opacity: 0, height: 0, y: -6, scale: 0.985 }}
            transition={{ type: "spring", stiffness: 340, damping: 30, mass: 0.8 }}
            className="mt-2 overflow-hidden rounded-2xl border border-slate-800 bg-[#060C18]/95 p-5 backdrop-blur-md md:hidden"
          >
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block text-base font-medium text-slate-200 hover:text-sky-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-4">
            <button
              type="button"
              onClick={onToggleLang}
              className="rounded-full border border-slate-700 px-4 py-2 font-mono text-xs text-slate-200"
            >
              PT / EN ({lang.toUpperCase()})
            </button>
            <a
              href="/curriculo-jonathan-bardanca.pdf"
              download
              className="rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-2 text-xs font-semibold text-slate-950 shadow-[0_0_15px_rgba(14,165,233,0.4)]"
            >
              {t.downloadCV}
            </a>
          </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
