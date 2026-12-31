import { useEffect, useState } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import ChatBot from "./components/ChatBot";
import Footer from "./components/Footer";

const navigation = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "tech", label: "Toolkit" },
  { id: "experience", label: "Journey" },
  { id: "blog", label: "Writing" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main > section"));
    function updateSection() {
      const marker = Math.max(100, window.innerHeight * 0.3);
      const current = sections.find(section => section.getBoundingClientRect().bottom > marker);
      setActiveSection(current?.id ?? "contact");
    }

    const observer = new ResizeObserver(updateSection);
    sections.forEach(section => observer.observe(section));
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const navigateTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="app-root">
        <header id="navbar">
          <div className="wrap nav-content">
            <button className="brand" onClick={() => navigateTo("home")} aria-label="Jestin, back to top">
              <img src="/mark.svg" width="32" height="28" alt="" />
              <span>Jestin<span>.</span></span>
            </button>
            <nav id="navigation" aria-label="Main navigation" className={menuOpen ? "open" : ""}>
              {navigation.map(({ id, label }) => (
                <button key={id} onClick={() => navigateTo(id)} aria-current={activeSection === id ? "location" : undefined}>
                  {label}
                </button>
              ))}
            </nav>
            <button className="nav-contact" onClick={() => navigateTo("contact")}>Let’s talk <ArrowUpRight size={17} /></button>
            <button className="nav-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-controls="navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </header>
        {menuOpen && <button aria-label="Dismiss menu" className="menu-backdrop" onClick={() => setMenuOpen(false)} />}
        <main>
          <Hero onScrollToProjects={() => navigateTo("projects")} onScrollToContact={() => navigateTo("contact")} />
          <Projects />
          <About />
          <Services />
          <TechStack />
          <Experience />
          <Blog />
          <Contact />
        </main>
        <Footer onNavigate={navigateTo} />
        {activeSection !== "home" && activeSection !== "contact" && (
          <button className="scroll-top" onClick={() => navigateTo("home")} aria-label="Scroll to top">
            <ArrowUp size={18} />
          </button>
        )}
        <ChatBot />
      </div>
    </MotionConfig>
  );
}
