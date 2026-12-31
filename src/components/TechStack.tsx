import { useState, type FC } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Cloud, Code2, Layers, Server, Sparkles, type LucideIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { TechLogo } from "./TechIcons";

interface TechBranch {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  groups: { name: string; technologies: string[] }[];
}

const branches: TechBranch[] = [
  {
    id: "backend", title: "Backend & data", subtitle: "Services, APIs, and persistence", icon: Server,
    groups: [
      { name: "Frameworks", technologies: ["Spring Boot", "Node.js", "Django", "FastAPI"] },
      { name: "Databases", technologies: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Redis"] },
    ],
  },
  {
    id: "web", title: "Languages & web", subtitle: "From core code to interfaces", icon: Code2,
    groups: [
      { name: "Languages", technologies: ["Java", "Python", "JavaScript", "TypeScript", "C", "C++", "Kotlin"] },
      { name: "Frontend", technologies: ["React", "Next.js", "HTML5", "CSS3", "Tailwind", "Bootstrap"] },
    ],
  },
  {
    id: "cloud", title: "Cloud & DevOps", subtitle: "Build, deploy, and operate", icon: Cloud,
    groups: [
      { name: "Platforms", technologies: ["AWS", "Azure", "OCI", "Vercel"] },
      { name: "Delivery", technologies: ["Docker", "Kubernetes", "Linux", "Bash"] },
    ],
  },
  {
    id: "tools", title: "Tools & AI", subtitle: "A practical creative toolkit", icon: Sparkles,
    groups: [
      { name: "Everyday tools", technologies: ["Git", "GitHub", "VS Code", "Postman", "Figma", "Photoshop"] },
      { name: "Intelligence", technologies: ["OpenCV", "NumPy", "Hugging Face"] },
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
  const reduceMotion = useReducedMotion();
  const visibleBranches = activeBranch ? branches.filter((branch) => branch.id === activeBranch) : branches;

  return (
    <section id="tech" aria-labelledby="tech-heading" className="portfolio-section">
      <div className="wrap">
        <SectionHeading id="tech" label="04 / Toolkit" title="Tech stack" />
        <div className="toolkit-controls">
          <div className="toolkit-filters" role="group" aria-label="Filter technology categories">
            <button type="button" className="toolkit-filter" aria-pressed={activeBranch === null} onClick={() => setActiveBranch(null)}>
              <Layers size={13} aria-hidden="true" /> All skills
            </button>
            {branches.map(({ id, title, icon: Icon }) => (
              <button key={id} type="button" className="toolkit-filter" aria-pressed={activeBranch === id} onClick={() => setActiveBranch((current) => current === id ? null : id)}>
                <Icon size={13} aria-hidden="true" /> {title}
              </button>
            ))}
          </div>

        </div>

        <motion.ul layout className="toolkit-grid" aria-label="Technology skills">
          {visibleBranches.map((branch, index) => {
            const Icon = branch.icon;
            const count = branch.groups.reduce((total, group) => total + group.technologies.length, 0);
            return (
              <motion.li
                layout
                key={branch.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.06 }}
                className="toolkit-card"
              >
                <div className="toolkit-card-top">
                  <span className="toolkit-card-icon"><Icon size={19} strokeWidth={1.6} aria-hidden="true" /></span>
                  <span className="toolkit-card-count">{String(count).padStart(2, "0")} SKILLS</span>
                </div>
                <div className="toolkit-card-title">
                  <div><h3>{branch.title}</h3><p>{branch.subtitle}</p></div>
                </div>
                <div className="toolkit-groups">
                  {branch.groups.map((group) => (
                    <div className="toolkit-group" key={group.name}>
                      <div className="toolkit-group-label"><span>{group.name}</span><i /></div>
                      <ul className="toolkit-skills" aria-label={group.name}>
                        {group.technologies.map((name) => <Technology key={name} name={name} />)}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.li>
            );
          })}
        </motion.ul>

      </div>
    </section>
  );
}
