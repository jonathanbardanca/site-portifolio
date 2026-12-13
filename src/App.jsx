import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Sobre } from "./components/Sobre";
import { Tecnologias } from './components/Tecnologias';
import {Projetos} from './components/Projetos';
import { Experiencias } from "./components/Experiencias";
import { Contato } from './components/Contato';

export default function App() {
  const [lang, setLang] = useState("pt");

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === "pt" ? "en" : "pt"));
  };

  return (
    <div
      className={`min-h-screen bg-bg-primary text-white w-full overflow-x-hidden`}
    >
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
    </div>
  );
}
