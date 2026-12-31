import { useState, type FC } from "react";
import { Cloud, Code2, Layers, Server, Sparkles, type LucideIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { TechLogo } from "./TechIcons";

interface TechBranch {
  id: string;
  title: string;
  icon: LucideIcon;
  groups: { name: string; technologies: string[] }[];
}

const branches: TechBranch[] = [
  {
    id: "backend", title: "Backend & data", icon: Server,
    groups: [
      { name: "Frameworks", technologies: ["Spring Boot", "Node.js", "Django", "FastAPI"] },
      { name: "Databases", technologies: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Redis"] },
    ],
  },
  {
    id: "web", title: "Languages & web", icon: Code2,
    groups: [
      { name: "Languages", technologies: ["Java", "Python", "JavaScript", "TypeScript", "C", "C++", "Kotlin"] },
      { name: "Frontend", technologies: ["React", "Next.js", "HTML5", "CSS3", "Tailwind", "Bootstrap"] },
    ],
  },
  {
    id: "cloud", title: "Cloud & DevOps", icon: Cloud,
    groups: [
      { name: "Cloud platforms", technologies: ["AWS", "Azure", "OCI", "Vercel"] },
      { name: "Deployment", technologies: ["Docker", "Kubernetes", "Linux", "Bash"] },
    ],
  },
  {
    id: "tools", title: "Tools & AI", icon: Sparkles,
    groups: [
      { name: "Everyday tools", technologies: ["Git", "GitHub", "VS Code", "Postman", "Figma", "Photoshop"] },
      { name: "AI & data", technologies: ["OpenCV", "NumPy", "Hugging Face"] },
    ],
  },
];

const Technology: FC<{ name: string }> = ({ name }) => {
  const darkLogo = ["GitHub", "AWS", "Vercel"].includes(name);
  return (
    <li className="toolkit-skill">
      <span aria-hidden="true" className={`toolkit-skill-icon ${darkLogo ? "toolkit-skill-icon-dark" : ""}`}>
        <TechLogo name={name === "C++" ? "cplusplus" : name} size={21} className="h-full w-full object-contain" />
      </span>
      <span>{name}</span>
    </li>
  );
};

export default function TechStack() {
  const [activeBranch, setActiveBranch] = useState<string | null>(null);
  const visibleBranches = activeBranch ? branches.filter((branch) => branch.id === activeBranch) : branches;

  return (
    <section id="tech" aria-labelledby="tech-heading" className="portfolio-section">
      <div className="wrap">
        <SectionHeading id="tech" label="04 / Toolkit" title="Tech stack" />
        <div className="toolkit-filters" role="group" aria-label="Filter technology categories">
          <button type="button" className="toolkit-filter" aria-pressed={activeBranch === null} onClick={() => setActiveBranch(null)}>
            <Layers size={13} aria-hidden="true" /> All tools
          </button>
          {branches.map(({ id, title, icon: Icon }) => (
            <button key={id} type="button" className="toolkit-filter" aria-pressed={activeBranch === id} onClick={() => setActiveBranch((current) => current === id ? null : id)}>
              <Icon size={13} aria-hidden="true" /> {title}
            </button>
          ))}
        </div>
        <div className="toolkit-groups" aria-live="polite">
          {visibleBranches.flatMap(branch => branch.groups).map(group => (
            <div className="toolkit-group" key={group.name}>
              <h3>{group.name}</h3>
              <ul aria-label={group.name}>
                {group.technologies.map(name => <Technology key={name} name={name} />)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
