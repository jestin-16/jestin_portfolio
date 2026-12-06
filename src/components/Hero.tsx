import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { useFirebase } from "../context/FirebaseContext";

interface HeroProps {
  onScrollToProjects: () => void;
  onScrollToContact: () => void;
}

export default function Hero({ onScrollToProjects, onScrollToContact }: HeroProps) {
  const { bio } = useFirebase();
  const reduceMotion = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="home" aria-labelledby="hero-heading" className="hero-section hero-profile-section">
      <div className="hero-shell">
        <div className="hero-main hero-profile-layout">
          <motion.div {...reveal(0.12)} className="hero-art">
            <div className="hero-art-backdrop" aria-hidden="true" />
            <svg viewBox="0 0 500 470" role="img" aria-labelledby="hero-portrait-title" className="hero-portrait">
              <title id="hero-portrait-title">A friendly illustration of a male software engineer</title>
              <defs>
                <linearGradient id="shirt-tone" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#f7f8f4" />
                  <stop offset="1" stopColor="#dfe7dc" />
                </linearGradient>
                <linearGradient id="skin-tone" x1="0" x2="0.9" y1="0" y2="1">
                  <stop offset="0" stopColor="#e3b695" />
                  <stop offset="1" stopColor="#c98f70" />
                </linearGradient>
              </defs>

              <circle cx="251" cy="220" r="174" fill="#eff3eb" />
              <circle cx="251" cy="220" r="145" fill="none" stroke="#dfe7dc" strokeDasharray="2 8" />
              <path d="M80 398c24-12 40-14 56-10m230-270c18 8 30 20 39 37" fill="none" stroke="#b7c5ae" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M110 470c8-73 28-109 73-130 22-10 47-15 68-15 24 0 51 6 73 17 44 22 62 60 69 128H110Z" fill="url(#shirt-tone)" stroke="#29372e" strokeWidth="3" strokeLinejoin="round" />
              <path d="M184 334l-15 39 58 51 24-35 24 35 58-51-17-41c-21-11-44-17-65-17-24 0-47 6-67 19Z" fill="#fff" stroke="#29372e" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M226 389l25 35 24-35-13-24h-23l-13 24Z" fill="#71856f" />
              <path d="M220 330v-31h62v33c-7 18-18 27-31 27s-24-10-31-29Z" fill="url(#skin-tone)" stroke="#29372e" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M167 160c0-53 35-87 84-87 52 0 84 36 84 91v61c0 52-36 91-84 91-47 0-84-39-84-91v-65Z" fill="url(#skin-tone)" stroke="#29372e" strokeWidth="3" />
              <path d="M163 172c-8-53 5-102 42-126 19-13 42-19 68-15 31 4 55 21 69 49 11 21 13 47 7 75-9-5-17-12-23-23-8-13-11-26-12-40-23 24-59 38-108 39-12 0-24-1-36-4 1 17-1 32-7 45Z" fill="#27322c" stroke="#27322c" strokeWidth="3" strokeLinejoin="round" />
              <path d="M161 173c-18-5-25 9-22 26 2 15 12 26 27 25m186-51c18-4 26 9 23 26-2 15-12 25-27 25" fill="url(#skin-tone)" stroke="#29372e" strokeWidth="2.5" />
              <path d="M190 183c9-7 19-8 29-3m55 0c10-5 20-4 29 3" fill="none" stroke="#29372e" strokeWidth="4" strokeLinecap="round" />
              <path d="M198 201v9m75-9v9" stroke="#29372e" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M235 205c-1 15-8 26-5 32 3 4 9 5 15 3" fill="none" stroke="#a46f55" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M214 252c12 12 25 17 39 17 15 0 28-6 39-18-4 23-18 35-39 35-20 0-34-12-39-34Z" fill="#fff" stroke="#29372e" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M225 274c8 4 17 6 27 6 10 0 19-2 27-6" fill="none" stroke="#a46f55" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M185 154c12-10 24-13 36-10m57 0c12-3 24 0 36 10" fill="none" stroke="#27322c" strokeWidth="7" strokeLinecap="round" />
              <path d="M144 383c-17 18-25 45-29 87m241-87c17 18 25 45 29 87" fill="none" stroke="#b9c7b3" strokeWidth="2" strokeLinecap="round" />

              <g transform="translate(363 300) rotate(9)">
                <path d="M-7 60c2-19 0-37-3-52-1-7 8-10 12-3l9 17-1-49c0-8 11-8 12 0l3 43 5-35c1-8 12-6 12 2v38l7-24c2-7 12-4 10 4l-7 38c-4 22-14 39-32 48l-18-5-7-22Z" fill="url(#skin-tone)" stroke="#29372e" strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M10 20l2 13m18-8v14m17-4-3 14" fill="none" stroke="#ad795e" strokeWidth="1.5" strokeLinecap="round" />
              </g>

              <g fill="#829476">
                <circle cx="105" cy="184" r="3" /><circle cx="397" cy="161" r="3" /><circle cx="393" cy="362" r="2" />
              </g>
              <path d="M112 161l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Zm284 44 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" fill="#91a184" />
            </svg>
            <div className="hero-art-note"><span>01</span><i /> BUILDER OF BACKEND SYSTEMS</div>
            <div className="hero-art-stamp" aria-hidden="true">JS<span>·</span></div>
          </motion.div>

          <div className="hero-copy hero-greeting">
            <motion.div {...reveal(0)} className="hero-availability">
              <span className="availability-dot" aria-hidden="true" />
              <span>Open to backend &amp; cloud opportunities</span>
            </motion.div>
            <motion.p {...reveal(0.08)} className="hero-eyebrow">BACKEND ENGINEER <span /> CLOUD &amp; PLATFORM SYSTEMS</motion.p>
            <motion.p {...reveal(0.14)} className="hero-salutation">Hey there, I&apos;m</motion.p>
            <motion.h1 {...reveal(0.2)} id="hero-heading" className="hero-name">Jestin<span className="hero-name-period">.</span></motion.h1>
            <motion.h2 {...reveal(0.28)} className="hero-statement font-display">
              I build reliable software<br /><span>for the real world.</span>
            </motion.h2>
            <motion.p {...reveal(0.36)} className="hero-description">
              I work across Java, Spring Boot, and cloud infrastructure to turn complex ideas into clear, dependable software.
            </motion.p>
            <motion.div {...reveal(0.44)} className="hero-actions">
              <button type="button" onClick={onScrollToProjects} className="hero-primary group">
                Explore my work <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
              <button type="button" onClick={onScrollToContact} className="hero-secondary group">
                Say hello <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </motion.div>
            <motion.div {...reveal(0.52)} className="hero-credentials">
              <span className="hero-credentials-location"><MapPin size={13} aria-hidden="true" />{bio.location || "Kerala, India"}</span>
              <span className="hero-credentials-divider" />
              <span>Java</span><span>Spring Boot</span><span>Cloud</span>
            </motion.div>
          </div>
        </div>
        <button type="button" onClick={onScrollToProjects} className="hero-scroll-link"><span>SCROLL TO SELECTED WORK</span><ArrowDown size={13} aria-hidden="true" /></button>
      </div>
    </section>
  );
}
