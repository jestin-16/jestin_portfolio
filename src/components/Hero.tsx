import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useFirebase } from "../context/FirebaseContext";

interface HeroProps {
  onScrollToProjects: () => void;
  onScrollToContact: () => void;
}

export default function Hero({ onScrollToProjects, onScrollToContact }: HeroProps) {
  const { bio } = useFirebase();
  const reduceMotion = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="home" aria-labelledby="hero-heading" className="hero-section hero-reference">
      <div className="hero-reference-shell">
        <div className="hero-reference-grid">
          <motion.div {...reveal(0.12)} className="hero-portrait-art">
            <div className="hero-portrait-disc" aria-hidden="true" />
            <svg viewBox="0 0 460 440" role="img" aria-labelledby="hero-portrait-title" className="hero-portrait-svg">
              <title id="hero-portrait-title">Black and white illustration of a male software engineer waving</title>
              <g stroke="#191b19" strokeLinecap="round" strokeLinejoin="round">
                <path d="M51 438c7-57 23-91 57-112 25-15 61-22 99-22 43 0 80 8 106 24 32 20 46 55 52 110H51Z" fill="#f1f1ef" strokeWidth="3" />
                <path d="m139 327 68 73 68-73c-20-12-43-18-68-18-24 0-48 6-68 18Z" fill="#fff" strokeWidth="2.5" />
                <path d="m178 351 29 49 28-49-13-26h-31l-13 26Z" fill="#191b19" strokeWidth="2" />
                <path d="M178 283v43l29 29 29-29v-43h-58Z" fill="#fff" strokeWidth="2.5" />

                <path d="M135 154c0-57 30-91 74-91 48 0 77 34 77 91v63c0 53-31 89-77 89-45 0-74-36-74-89v-63Z" fill="#fff" strokeWidth="3" />
                <path d="M130 163c-9-55 1-96 33-119 19-13 42-18 68-14 36 5 58 30 64 66 4 21 1 43-5 62-11-8-18-21-22-40-19 19-53 31-96 32-14 0-27-2-39-6 2 14 1 27-3 39Z" fill="#191b19" strokeWidth="3" />
                <path d="M137 167c-15-7-24 2-23 19 1 14 9 24 23 25m145-44c15-7 24 2 23 19-1 14-9 24-23 25" fill="#fff" strokeWidth="2.5" />
                <path d="M154 177c9-7 20-8 30-3m53 0c10-5 21-4 30 3" fill="none" strokeWidth="3.5" />
                <path d="M165 194v10m65-10v10" fill="none" strokeWidth="4" />
                <path d="M197 198c0 15-7 24-5 31 2 4 7 5 12 4" fill="none" stroke="#555955" strokeWidth="2" />
                <path d="M179 247c9 9 19 13 30 13 12 0 22-5 32-14" fill="none" strokeWidth="3" />

                <path d="M290 314c16-20 25-42 35-68l15-37c3-8 14-5 12 4l-7 29 25-55c4-8 15-3 11 5l-20 49 30-41c5-7 15 0 10 7l-27 42 28-24c7-6 14 3 8 9l-43 48c-17 19-36 34-60 46Z" fill="#fff" strokeWidth="2.7" />
                <path d="M282 324c14 16 27 36 37 61l11 31-52 21-34-72" fill="#f1f1ef" strokeWidth="3" />
                <path d="M293 354c10 12 18 26 25 42" fill="none" stroke="#8d918d" strokeWidth="1.5" />
              </g>
              <path d="M81 329c12-8 24-12 37-12m202-82 11-10" fill="none" stroke="#a4a8a4" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div className="hero-portrait-caption"><span>01</span><i /> JAVA · SPRING · CLOUD</div>
          </motion.div>

          <div className="hero-reference-copy">
            <motion.p {...reveal(0.04)} className="hero-reference-kicker">BACKEND ENGINEER <span /> CLOUD SYSTEMS</motion.p>
            <motion.p {...reveal(0.1)} className="hero-reference-intro">Hello, I&apos;m Jestin.</motion.p>
            <motion.h1 {...reveal(0.16)} id="hero-heading" className="hero-reference-title">Say hello<span>!</span></motion.h1>
            <motion.p {...reveal(0.24)} className="hero-reference-description">
              I design and build dependable backend systems with Java, Spring Boot, and cloud technology.
            </motion.p>
            <motion.div {...reveal(0.3)} className="hero-reference-actions">
              <button type="button" onClick={onScrollToContact} className="hero-reference-primary group">
                Say hey! <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
              <button type="button" onClick={onScrollToProjects} className="hero-reference-work">Explore my work</button>
            </motion.div>
            <motion.div {...reveal(0.36)} className="hero-reference-meta">
              <span><MapPin size={12} aria-hidden="true" />{bio.location || "Kerala, India"}</span>
              <i />
              <span>Java · Spring Boot · Cloud</span>
            </motion.div>
          </div>
        </div>
        <div className="hero-reference-bottom"><span>JESTIN · BACKEND &amp; CLOUD ENGINEERING</span><span>SCROLL TO EXPLORE ↓</span></div>
      </div>
    </section>
  );
}
