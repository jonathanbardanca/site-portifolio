import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Sobre } from "./components/Sobre";
import { Tecnologias } from './components/Tecnologias';
import {Projetos} from './components/Projetos';
import { Experiencias } from "./components/Experiencias";
import { Contato } from './components/Contato';
import { AnimatePresence } from 'motion/react';
import { IntroScreen } from './components/IntroScreen.jsx';

export default function App() {
  const [lang, setLang] = useState("pt");
  const [introVisible, setIntroVisible] = useState(true);
  const [siteStarted, setSiteStarted] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === "pt" ? "en" : "pt"));
  };

  return (
    <div
      className="flow-root min-h-screen w-full overflow-x-clip bg-bg-primary text-white"
    >
      <AnimatePresence onExitComplete={() => setSiteStarted(true)}>
        {introVisible && <IntroScreen lang={lang} onComplete={() => setIntroVisible(false)} />}
      </AnimatePresence>
      {siteStarted && (
        <>
          <Header lang={lang} onToggleLang={toggleLang} />
          <main className="w-full">
            <Hero lang={lang}/>
            <Sobre lang={lang}/>
            <Tecnologias lang={lang} />
            <Projetos lang={lang} />
            <Experiencias lang={lang} />
          </main>

          <footer>
            <Contato lang={lang} />
          </footer>
        </>
      )}
    </div>
  );
}
