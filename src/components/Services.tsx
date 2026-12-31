import SectionHeading from "./SectionHeading";
import { Database, Server, Cpu, Layers } from "lucide-react";

export default function Services() {
  const servicesData = [
    {
      num: "01",
      icon: <Server size={25} />,
      title: "Backend API Architecture",
      description: "Engineering modular Java controllers, Spring Security filter chains, global exception handlers, and clean domain service layers.",
      tags: ["RESTful APIs", "Spring Boot 3", "JWT Auth", "Postman"],
    },
    {
      num: "02",
      icon: <Layers size={25} />,
      title: "DevOps & Cloud Pipelines",
      description: "Automated multi-stage Docker builds, Jenkins CI/CD automation pipelines, Kubernetes pod manifests, and cluster deployments.",
      tags: ["Docker", "Kubernetes", "Jenkins CI/CD", "AWS EKS"],
    },
    {
      num: "03",
      icon: <Cpu size={25} />,
      title: "Full-Stack Integration",
      description: "Constructing modern React & TypeScript applications with Tailwind CSS to seamlessly consume decoupled backend REST microservices.",
      tags: ["React 19", "TypeScript", "Tailwind CSS", "Vite"],
    },
    {
      num: "04",
      icon: <Database size={25} />,
      title: "Relational Database Design",
      description: "Optimizing PostgreSQL and MySQL schemas, connection pooling with HikariCP, ACID transactions, and query index performance tuning.",
      tags: ["PostgreSQL", "MySQL", "HikariCP", "JPA / Hibernate"],
    },
  ];

  return (
    <section id="services" aria-labelledby="services-heading" className="portfolio-section">
      <div className="wrap">
        <SectionHeading id="services" label="03 / Services" title="What I build" />
        <div className="services-grid">
          {servicesData.map(service => (
            <article key={service.num}>
              {service.icon}
              <h3>{service.title}</h3>
              <p className="description">{service.description}</p>
              <ul className="tags">{service.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
