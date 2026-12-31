import { useFirebase } from "../context/FirebaseContext";
import InteractiveConsole from "./InteractiveConsole";
import SectionHeading from "./SectionHeading";
import { ChevronDown, GraduationCap, MapPin } from "lucide-react";

export default function About() {
  const { bio } = useFirebase();
  return (
    <section id="about" aria-labelledby="about-heading" className="portfolio-section">
      <div className="wrap about-layout">
        <div>
          <SectionHeading id="about" label="02 / About" title="Behind the code" />
          <p className="description whitespace-pre-line">{bio.aboutFull}</p>
          <div className="about-details">
            <span><GraduationCap size={18} />MCA · Amal Jyothi College of Engineering</span>
            <span><MapPin size={17} />{bio.location}</span>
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
