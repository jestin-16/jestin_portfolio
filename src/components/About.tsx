import { reveal } from "../lib/reveal";
import { useFirebase } from "../context/FirebaseContext";
import InteractiveConsole from "./InteractiveConsole";
import SectionHeading from "./SectionHeading";
import { ChevronDown, Download, GraduationCap } from "lucide-react";
import { RESUME_URL } from "../data";

export default function About() {
  const { bio } = useFirebase();
  return (
    <section id="about" aria-labelledby="about-heading" className="portfolio-section">
      <div className="wrap about-layout">
        <div ref={reveal}>
          <SectionHeading id="about" label="02 / About" title="About me" />
          <p className="bio-lead">I’m {bio.name}, a Java developer based in {bio.location}.</p>
          <p className="description whitespace-pre-line">{bio.aboutFull}</p>
          <div className="about-details">
            <span><GraduationCap size={18} />MCA · Amal Jyothi College of Engineering</span>
            <a className="text-link w-fit" href={RESUME_URL} download>
              <Download size={18} aria-hidden="true" /> Download resume (PDF)
            </a>
          </div>
          <details className="principles">
            <summary>Engineering principles <ChevronDown size={16} /></summary>
            <dl>
              <dt>Domain modeling</dt>
              <dd>I map entity relationships and choose transaction boundaries before writing queries.</dd>
              <dt>API design</dt>
              <dd>I keep authentication and error handling separate from the business logic in each service.</dd>
              <dt>Cloud delivery</dt>
              <dd>I package services in Docker images and define their deployments in Kubernetes manifests.</dd>
            </dl>
          </details>
        </div>
        <InteractiveConsole />
      </div>
    </section>
  );
}
