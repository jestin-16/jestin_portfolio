import { useFirebase } from "../context/FirebaseContext";
import SectionHeading from "./SectionHeading";
import { ChevronDown } from "lucide-react";

export default function Experience() {
  const { experiences } = useFirebase();

  return (
    <section id="experience" aria-labelledby="experience-heading" className="portfolio-section">
      <div className="wrap">
        <SectionHeading id="experience" label="05 / Journey" title="Education & experience" />
        <div className="timeline">
          {experiences.map(exp => (
            <details key={exp.id}>
              <summary>
                <span>{exp.period}</span>
                <div><h3>{exp.role}</h3><p>{exp.institution}</p></div>
                <ChevronDown size={20} />
              </summary>
              <div className="description">
                <p>{exp.location}</p>
                <p>{exp.description}</p>
                <ul>{exp.achievements.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
