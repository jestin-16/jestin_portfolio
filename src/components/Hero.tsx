import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Cloud, Database, MapPin, Server, Workflow } from "lucide-react";
import { useFirebase } from "../context/FirebaseContext";

interface HeroProps {
  onScrollToProjects: () => void;
  onScrollToContact: () => void;
}

const layers = [
  { name: "API", title: "Clear interfaces.", detail: "Well-defined endpoints make complex services easier to use and evolve.", icon: Workflow },
  { name: "Services", title: "Thoughtful backend logic.", detail: "Focused Java and Spring Boot services turn business rules into dependable software.", icon: Server },
  { name: "Infrastructure", title: "Built to ship with confidence.", detail: "Containers, cloud platforms, and delivery pipelines keep systems ready for production.", icon: Cloud },
];

export default function Hero({ onScrollToProjects, onScrollToContact }: HeroProps) {
  const { bio } = useFirebase();
  const [activeLayer, setActiveLayer] = useState(1);
  const reduceMotion = useReducedMotion();
  const active = layers[activeLayer];
  const ActiveIcon = active.icon;

  return (
    <section id="home" aria-labelledby="hero-heading" className="hero-section">
      <div className="hero-shell">
        <div className="hero-main">
          <div className="hero-copy">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.55 }}
              className="hero-availability"
            >
              <span className="availability-dot" aria-hidden="true" />
              <span>Open to backend &amp; cloud opportunities</span>
              <span className="hero-availability-location"><MapPin size={12} aria-hidden="true" />{bio.location || "Kerala, India"}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.06 }}
              className="hero-eyebrow"
            >
              BACKEND ENGINEER <span /> CLOUD &amp; PLATFORM SYSTEMS
            </motion.p>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.1 }}
              className="hero-name"
            >
              Jestin<span className="hero-name-period">.</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.18 }}
              className="hero-statement font-display"
            >
              Reliable systems.<br />
              <span>Thoughtfully engineered.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.25 }}
              className="hero-description"
            >
              I work across Java, Spring Boot, and cloud infrastructure to make complex ideas clear, useful software.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.32 }}
              className="hero-actions"
            >
              <button type="button" onClick={onScrollToProjects} className="hero-primary group">
                Explore selected work <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
              <button type="button" onClick={onScrollToContact} className="hero-secondary group">
                Get in touch <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 22, scale: reduceMotion ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : 0.2 }}
            className="hero-visual"
            aria-label="Interactive overview of a backend system"
          >
            <div className="hero-visual-top">
              <div className="hero-visual-label"><span className="hero-visual-mark"><Workflow size={14} /></span><span>System overview</span></div>
              <span className="hero-live"><i /> ENGINEERING FLOW</span>
            </div>

            <div className="hero-diagram">
              <div className="hero-diagram-caption"><span>REQUEST PATH</span><span>01 — 03</span></div>
              <button type="button" className={`hero-node hero-node-client ${activeLayer === 0 ? "is-active" : ""}`} onClick={() => setActiveLayer(0)} aria-pressed={activeLayer === 0}>
                <span className="hero-node-icon"><Workflow size={17} /></span>
                <span><small>ENTRY POINT</small><strong>API layer</strong></span>
                <span className="hero-node-index">01</span>
              </button>
              <div className="hero-connector"><span /></div>
              <button type="button" className={`hero-node hero-node-service ${activeLayer === 1 ? "is-active" : ""}`} onClick={() => setActiveLayer(1)} aria-pressed={activeLayer === 1}>
                <span className="hero-node-icon"><Server size={17} /></span>
                <span><small>CORE LOGIC</small><strong>Spring services</strong></span>
                <span className="hero-node-index">02</span>
              </button>
              <div className="hero-connector"><span /></div>
              <div className="hero-node-pair">
                <div className="hero-node hero-node-compact">
                  <span className="hero-node-icon"><Database size={16} /></span><span><small>DATA</small><strong>Persistence</strong></span>
                </div>
                <button type="button" className={`hero-node hero-node-compact ${activeLayer === 2 ? "is-active" : ""}`} onClick={() => setActiveLayer(2)} aria-pressed={activeLayer === 2}>
                  <span className="hero-node-icon"><Cloud size={16} /></span><span><small>DELIVERY</small><strong>Cloud runtime</strong></span>
                </button>
              </div>
            </div>

            <div className="hero-visual-bottom">
              <div className="hero-active-layer">
                <span className="hero-active-icon"><ActiveIcon size={15} /></span>
                <span><small>IN FOCUS · {active.name.toUpperCase()}</small><strong>{active.title}</strong></span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p key={activeLayer} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: reduceMotion ? 0 : 0.2 }}>
                  {active.detail}
                </motion.p>
              </AnimatePresence>
              <div className="hero-layer-switch" role="group" aria-label="Focus the system overview">
                {layers.map((layer, index) => (
                  <button key={layer.name} type="button" onClick={() => setActiveLayer(index)} aria-pressed={activeLayer === index}>
                    <span>0{index + 1}</span>{layer.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="hero-visual-orbit" aria-hidden="true" />
          </motion.div>
        </div>

        <div className="hero-baseline">
          <span className="hero-baseline-label">WORKING WITH</span>
          <div className="hero-tech-list">
            {["Java", "Spring Boot", "PostgreSQL", "Docker", "AWS"].map((name) => <span key={name}>{name}</span>)}
          </div>
          <button type="button" onClick={onScrollToProjects} className="hero-scroll-link">Scroll to selected work <ArrowDown size={13} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}
