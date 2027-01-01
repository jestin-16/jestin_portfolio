import { reveal } from "../lib/reveal";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Layers, Play, X } from "lucide-react";
import { useFirebase } from "../context/FirebaseContext";
import type { Project } from "../types";
import SectionHeading from "./SectionHeading";
import ProjectDemo from "./ProjectDemo";

const gallery = new Map([
  ["opspilot", { label: "OpsPilot", demo: true }],
  ["microservices-cicd", { label: "CI/CD pipeline", demo: true }],
  ["lab-automation", { label: "Lab automation", demo: true }],
  ["magic-paints", { label: "Magic Paints", demo: false }],
  ["event-management", { label: "Event booking", demo: true }],
  ["music-recommender", { label: "Music discovery", demo: true }],
]);

function Blueprint({ project }: { project: Project }) {
  return (
    <div className="blueprint">
      <p>{project.longDescription}</p>
      <ul className="tags" aria-label="Full technology stack">
        {project.tags.map(tag => <li key={tag}>{tag}</li>)}
      </ul>
      {project.metrics.length > 0 && (
        <dl className="metrics">
          {project.metrics.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      )}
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
  const index = Math.max(0, projects.findIndex(item => item.id === selectedId));
  const project = projects[index];

  function open(view: "demo" | "blueprint") {
    setView(view);
    dialog.current?.showModal();
  }

  function step(offset: number) {
    setSelectedId(projects[(index + offset + projects.length) % projects.length].id);
  }

  if (!project) return null;
  return (
    <section id="projects" aria-labelledby="projects-heading" className="portfolio-section">
      <div className="wrap">
        <div ref={reveal} className="section-bar">
          <SectionHeading id="projects" label="01 / Work" title="Selected projects" />
          {projects.length > 1 && (
            <div className="project-paging">
              <span>{index + 1} / {projects.length}</span>
              <button onClick={() => step(-1)} aria-label="Previous project"><ArrowLeft /></button>
              <button onClick={() => step(1)} aria-label="Next project"><ArrowRight /></button>
            </div>
          )}
        </div>
        <article ref={reveal} className="project-feature" aria-live="polite" aria-atomic="true">
          <div className="project-art" aria-hidden="true">
            {gallery.has(project.id)
              ? <div className="pixel-item" data-art={project.id} key={project.id} />
              : <Layers size={108} strokeWidth={1} />}
          </div>
          <div className="project-info" key={project.id}>
            <p className="project-type">{project.subtitle}</p>
            <h3>{project.title}</h3>
            <p className="description">{project.description}</p>
            <ul className="tags" aria-label="Key technologies">
              {project.tags.slice(0, 4).map(tag => <li key={tag}>{tag}</li>)}
            </ul>
            <div className="project-actions">
              {gallery.get(project.id)?.demo && <button className="primary" onClick={() => open("demo")}><Play size={16} />Try demo</button>}
              <button className="text-link" onClick={() => open("blueprint")}>View blueprint <ArrowUpRight size={17} /></button>
              {project.githubUrl && !/^https?:\/\/(www\.)?github\.com\/?$/.test(project.githubUrl) && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-link"><Github size={16} />Repository</a>
              )}
            </div>
          </div>
        </article>
        {projects.length > 1 && (
          <div ref={reveal} className="project-list" role="group" aria-label="Select a project">
            {projects.map(item => (
              <button key={item.id} aria-pressed={project.id === item.id} onClick={() => setSelectedId(item.id)}>
                {gallery.has(item.id)
                  ? <span className="pixel-item" data-art={item.id} aria-hidden="true" />
                  : <Layers size={24} />}
                <span className="project-name">{gallery.get(item.id)?.label ?? item.title}</span>
              </button>
            ))}
          </div>
        )}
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
