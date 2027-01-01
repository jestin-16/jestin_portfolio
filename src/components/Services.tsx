import { reveal } from "../lib/reveal";
import SectionHeading from "./SectionHeading";
import { Cloud, Database, PanelsTopLeft, Server } from "lucide-react";

const services = [
  {
    icon: Server,
    title: "Backend APIs",
    description: "I build Spring Boot APIs with clear endpoints, role-based access, and consistent error responses.",
  },
  {
    icon: Cloud,
    title: "Cloud deployment",
    description: "I automate builds with Jenkins, package services in Docker, and roll out updates on Kubernetes.",
  },
  {
    icon: Database,
    title: "Database design",
    description: "I design PostgreSQL and MySQL schemas, tune slow queries, and use transactions to keep records consistent.",
  },
  {
    icon: PanelsTopLeft,
    title: "Web applications",
    description: "I connect React and TypeScript interfaces to backend services so people can manage deployments, bookings, and reports.",
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="portfolio-section">
      <div className="wrap split-section">
        <SectionHeading animate id="services" label="03 / Services" title="What I build" />
        <div className="service-list">
          {services.map(({ title, icon: Icon, description }) => (
            <article key={title} ref={reveal}>
              <span><Icon size={23} strokeWidth={1.8} /></span>
              <div>
                <h3>{title}</h3>
                <p className="description">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
