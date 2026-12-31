import { useRef, useState } from "react";
import { ArrowUpRight, Boxes, ChevronRight, GitBranch, Github, Layers, Monitor, Music, Play, Ticket, X } from "lucide-react";
import { useFirebase } from "../context/FirebaseContext";
import type { Project } from "../types";
import SectionHeading from "./SectionHeading";
import ProjectDemo from "./ProjectDemo";

const demos = new Map([
  ["opspilot", Boxes],
  ["microservices-cicd", GitBranch],
  ["lab-automation", Monitor],
  ["event-management", Ticket],
  ["music-recommender", Music],
]);

function Blueprint({ project }: { project: Project }) {
  return (
    <div className="blueprint">
      <p>{project.longDescription}</p>
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <h4>Features</h4>
          <ul>{project.features.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <h4>Workflow</h4>
          <ol>{project.steps.map(step => (
            <li key={step.title}>
              <strong>{step.title}</strong> <small>{step.time}</small>
              <p>{step.description}</p>
            </li>
          ))}</ol>
        </div>
      </div>
      <div>
        <h4>{project.architectureDiagramTitle}</h4>
        <ul>{project.architectureDetails.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
  );
}

export default function Projects() {
  const { projects } = useFirebase();
  const [selectedId, setSelectedId] = useState("");
  const [view, setView] = useState<"demo" | "blueprint" | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const project = projects.find(item => item.id === selectedId) ?? projects[0];

  function open(view: "demo" | "blueprint") {
    setView(view);
    dialog.current?.showModal();
  }

  if (!project) return null;
  return (
    <section id="projects" aria-labelledby="projects-heading" className="portfolio-section">
      <div className="wrap">
        <SectionHeading id="projects" label="01 / Work" title="Selected projects" />
        <div className="project-browser">
          <div className="project-list" role="group" aria-label="Select a project">
            {projects.map(item => {
              const Icon = demos.get(item.id) ?? Layers;
              return (
                <button key={item.id} aria-pressed={project.id === item.id} onClick={() => setSelectedId(item.id)}>
                  <Icon size={21} />{item.title}<ChevronRight size={17} />
                </button>
              );
            })}
          </div>
          <select className="project-select" aria-label="Select a project" value={project.id} onChange={event => setSelectedId(event.target.value)}>
            {projects.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
          <article className="project-info" aria-live="polite">
            <div>
              <p className="eyebrow">{project.subtitle}</p>
              <h3>{project.title}</h3>
              <p className="description">{project.description}</p>
            </div>
            <ul className="tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            <dl className="metrics">
              {project.metrics.map(({label, value}) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-3 items-center">
              {demos.has(project.id) && <button className="primary" onClick={() => open("demo")}><Play size={15} />Try demo</button>}
              <button className="secondary" onClick={() => open("blueprint")}>Blueprint <ArrowUpRight size={16} /></button>
              {project.githubUrl && !/^https?:\/\/(www\.)?github\.com\/?$/.test(project.githubUrl) && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="contact-social"><Github size={16} />Repository</a>
              )}
            </div>
          </article>
        </div>
        <dialog ref={dialog} aria-labelledby="project-dialog-title" onClose={() => setView(null)}
          onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
          <div className="project-dialog-title">
            <h3 id="project-dialog-title">{project.title} · {view === "demo" ? "Interactive demo" : "Blueprint"}</h3>
            <button onClick={() => dialog.current?.close()} aria-label="Close project"><X size={22} /></button>
          </div>
          {view === "demo" && <ProjectDemo proj={project} />}
          {view === "blueprint" && <Blueprint project={project} />}
        </dialog>
      </div>
    </section>
  );
}
