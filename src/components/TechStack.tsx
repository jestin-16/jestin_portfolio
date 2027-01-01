import { useState, type CSSProperties } from "react";
import SectionHeading from "./SectionHeading";
import { reveal } from "../lib/reveal";

const tools = {
  java: ["Java", "Backend services with JPA and Hibernate"],
  spring: ["Spring Boot", "REST APIs with Spring MVC and Spring Data JPA"],
  postgresql: ["PostgreSQL", "Relational data and transactions"],
  docker: ["Docker", "Packaging services in containers"],
  kubernetes: ["Kubernetes", "Deploying and scaling containers"],
  amazonwebservices: ["AWS", "Cloud hosting and infrastructure"],
  redis: ["Redis", "In-memory caching"],
  react: ["React", "Interactive dashboards and UI components"],
  nodejs: ["Node.js", "Express.js APIs and service gateways"],
  django: ["Django", "Python web apps and data models"],
  fastapi: ["FastAPI", "Python APIs and request validation"],
  mysql: ["MySQL", "SQL queries and data storage"],
  mongodb: ["MongoDB", "Document storage and flexible schemas"],
  firebase: ["Firebase", "Sign-in and real-time data sync"],
  python: ["Python", "Automation and data processing"],
  javascript: ["JavaScript", "Browser interactions"],
  typescript: ["TypeScript", "Type checking for web applications"],
  c: ["C", "Memory management and data structures"],
  cplusplus: ["C++", "Algorithms and data structures"],
  kotlin: ["Kotlin", "Android and JVM applications"],
  nextjs: ["Next.js", "Routing and server rendering"],
  html5: ["HTML5", "Semantic page structure"],
  css3: ["CSS3", "Responsive layouts and animations"],
  tailwindcss: ["Tailwind", "Utility classes for UI styling"],
  bootstrap: ["Bootstrap", "Responsive UI prototypes"],
  azure: ["Azure", "Cloud app deployment"],
  oracle: ["OCI", "Cloud computing and networking"],
  vercel: ["Vercel", "Web previews and deployments"],
  linux: ["Linux", "Server administration"],
  bash: ["Bash", "Build scripts and server automation"],
  git: ["Git", "Version control and branching"],
  github: ["GitHub", "Code reviews and build automation"],
  vscode: ["VS Code", "Editing and debugging code"],
  postman: ["Postman", "API testing and response inspection"],
  figma: ["Figma", "Interface design and prototyping"],
  photoshop: ["Photoshop", "Image editing and visual assets"],
  opencv: ["OpenCV", "Image processing and feature detection"],
  numpy: ["NumPy", "Numerical operations on arrays"],
  huggingface: ["Hugging Face", "Pretrained models and datasets"],
};

type Tool = keyof typeof tools;
const categories: { title: string; items: Tool[] }[] = [
  {
    title: "Featured",
    items: [
      "java", "spring", "postgresql", "docker", "kubernetes",
      "react", "typescript", "nodejs", "redis", "amazonwebservices",
      "python", "mysql", "github", "nextjs", "javascript",
    ],
  },
  { title: "Backend & data", items: ["spring", "nodejs", "django", "fastapi", "postgresql", "mysql", "mongodb", "firebase", "redis"] },
  { title: "Languages & web", items: ["java", "python", "javascript", "typescript", "c", "cplusplus", "kotlin", "react", "nextjs", "html5", "css3", "tailwindcss", "bootstrap"] },
  { title: "Cloud & DevOps", items: ["amazonwebservices", "azure", "oracle", "vercel", "docker", "kubernetes", "linux", "bash"] },
  { title: "Tools & AI", items: ["git", "github", "vscode", "postman", "figma", "photoshop", "opencv", "numpy", "huggingface"] },
  { title: "All tools", items: Object.keys(tools) as Tool[] },
];

export default function TechStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const category = categories[activeIndex];
  const [selected, setSelected] = useState<Tool | null>(null);

  return (
    <section id="tech" aria-labelledby="tech-heading" className="portfolio-section">
      <div className="wrap toolkit">
        <SectionHeading animate id="tech" label="04 / Toolkit" title="Tech stack" />
        <div className="toolkit-filters" ref={reveal} role="group" aria-label="Filter technology categories">
          {categories.map((item, index) => (
            <button key={item.title} type="button" aria-pressed={index === activeIndex}
              onClick={() => {
                setActiveIndex(index);
                setSelected(null);
              }}>
              {item.title}
            </button>
          ))}
        </div>

        <div className="toolkit-grid" ref={reveal} role="group" aria-label={category.title}>
          {category.items.map((id, index) => {
            const [name, description] = tools[id];
            const expanded = selected === id;
            return (
              <button key={`${category.title}-${id}`} type="button" className="toolkit-logo" data-tool={id}
                aria-label={name} aria-expanded={expanded} aria-controls={`tool-${id}`}
                aria-describedby={expanded ? `tool-${id}` : undefined}
                onClick={event => {
                  // Respect the mobile scroll margin so the description clears the fixed header.
                  if (!expanded) event.currentTarget.scrollIntoView({ block: "nearest" });
                  setSelected(expanded ? null : id);
                }}
                onBlur={() => setSelected(null)}
                onKeyDown={event => { if (event.key === "Escape") setSelected(null); }}
                style={{ "--order": Math.min(index, 10) } as CSSProperties}>
                <span className="toolkit-brand">
                  <img src={`/tech/${id}.svg`} alt="" width="36" height="36" />
                  {id !== "amazonwebservices" && name}
                </span>
                <span className="toolkit-detail" id={`tool-${id}`} hidden={!expanded}>
                  <strong>{name}</strong>
                  {description}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
