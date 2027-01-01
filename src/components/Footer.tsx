import { reveal } from "../lib/reveal";
import AdminDashboard from "./AdminDashboard";
import { ArrowUp, Mail, Github, Linkedin } from "lucide-react";
import { useFirebase } from "../context/FirebaseContext";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const footerLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "tech", label: "Toolkit" },
  { id: "blog", label: "Writing" },
];

export default function Footer({ onNavigate }: FooterProps) {
  const { bio } = useFirebase();
  return (
    <footer id="footer" className="portfolio-footer">
      <div className="wrap">
        <div ref={reveal} className="footer-main">
          <button type="button" onClick={() => onNavigate("home")} aria-label="Jestin, back to top" className="group footer-brand inline-flex items-center gap-2.5 text-left">
            <img src="/mark.svg" alt="" width="32" />
            <span className="font-display text-xl font-bold text-ink">Jestin<span className="mt-0.5 block font-sans text-sm font-normal tracking-normal text-muted">Backend &amp; cloud engineering</span></span>
          </button>
          <nav aria-label="Footer navigation" className="footer-navigation">
            {footerLinks.map(({ id, label }) => <button key={id} type="button" onClick={() => onNavigate(id)} className="footer-link">{label}</button>)}
          </nav>
          <div className="footer-socials">
            <a href={bio.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)"><Github size={19} aria-hidden="true" /></a>
            {bio.socials.linkedin?.match(/linkedin\.com\/in\/.+/) && <a href={bio.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><Linkedin size={19} aria-hidden="true" /></a>}
            <a href={`mailto:${bio.email}`} aria-label={`Email ${bio.name.trim().split(/\s+/)[0]}`}><Mail size={19} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Jestin</span>
          <AdminDashboard />
          <button type="button" onClick={() => onNavigate("home")} className="group inline-flex min-h-10 items-center gap-2 transition-colors hover:text-accent">Back to top<ArrowUp size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5" /></button>
        </div>
      </div>
    </footer>
  );
}
