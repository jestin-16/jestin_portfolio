import { reveal } from "../lib/reveal";
import { useFirebase } from "../context/FirebaseContext";
import SectionHeading from "./SectionHeading";
import { ChevronDown } from "lucide-react";

export default function Experience() {
  const { experiences } = useFirebase();

  return (
    <section id="experience" aria-labelledby="experience-heading" className="portfolio-section">
      <div className="wrap split-section">
        <SectionHeading animate id="experience" label="05 / Journey" title={experiences.every(item => item.category === "academic") ? "Education" : "My journey"} />
        <div className="timeline">
          {experiences.map((exp, index) => (
            <details ref={reveal} key={exp.id} open={index === 0}>
              <summary>
                <span>{exp.period}</span>
                <strong>{exp.role}</strong>
                <span>{exp.institution}</span>
                <ChevronDown size={20} />
              </summary>
              <div className="description">
                <p className="university">{exp.location}</p>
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
