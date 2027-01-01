import { ArrowDown, ArrowUpRight, FileUser, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { useFirebase } from "../context/FirebaseContext";
import { RESUME_URL } from "../data";

interface HeroProps {
  onScrollToProjects: () => void;
  onScrollToContact: () => void;
}

export default function Hero({ onScrollToProjects, onScrollToContact }: HeroProps) {
  const { bio } = useFirebase();

  return (
    <section id="home" aria-labelledby="hero-heading">
      <div className="wrap intro">
        <div className="intro-copy">
          <p className="availability"><span />Open to opportunities</p>
          <h1 id="hero-heading">{bio.name.trim().split(/\s+/)[0]}<span>.</span></h1>
          <p className="role-title">Backend &amp; Cloud Engineer</p>
          <p className="intro-detail">
            I build reliable APIs, distributed systems, and cloud infrastructure with Java and Spring Boot.
          </p>
          <div className="intro-actions">
            <button className="primary" onClick={onScrollToProjects}>View projects <ArrowDown size={18} /></button>
            <button className="secondary" onClick={onScrollToContact}>Get in touch <ArrowUpRight size={18} /></button>
          </div>
          <div className="intro-meta">
            <a href={bio.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            {bio.socials.linkedin?.match(/linkedin\.com\/in\/.+/) && (
              <a href={bio.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            )}
            <a href={`mailto:${bio.email}`} aria-label="Email Jestin"><Mail /></a>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" title="View resume (PDF)"
              aria-label="View resume (PDF, opens in a new tab)"><FileUser aria-hidden="true" /></a>
            <span><MapPin size={16} />{bio.location}</span>
          </div>
        </div>
        <div className="workstation" aria-hidden="true">
          <svg className="absolute" width="0" height="0" focusable="false">
            <defs>
              {/* Recolor the workstation while keeping the leaves and power light green. */}
              <filter id="cobalt-workstation" colorInterpolationFilters="sRGB">
                <feColorMatrix type="matrix" result="blue" values="
                  .46 .54 0 0 0
                  .93 .07 0 0 0
                  0   0   1 0 0
                  0   0   0 1 0" />
                <feColorMatrix in="SourceGraphic" type="matrix" result="greens" values="
                  1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                 -6 6 0 0 0" />
                <feComposite in="greens" in2="blue" operator="over" />
              </filter>
            </defs>
          </svg>
          <div className="starfield" />
          <i /><i /><i /><i /><i /><i /><i />
          <img src="/workstation.png" alt="" fetchPriority="high" width="1402" height="1122" />
        </div>
      </div>
      <button className="scroll-hint" onClick={onScrollToProjects}>
        Scroll to explore
        <svg viewBox="0 0 14 10" width="15" fill="currentColor" aria-hidden="true">
          <path d="M0 0h2v2H0zm2 2h2v2H2zm2 2h2v2H4zm2 2h2v2H6zm2-2h2v2H8zm2-2h2v2h-2zm2-2h2v2h-2z" />
        </svg>
      </button>
    </section>
  );
}
