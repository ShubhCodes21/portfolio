"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import EditorWindow from "./EditorWindow";
import ScrollReveal from "./ScrollReveal";

interface Project {
  filename: string;
  title: string;
  status: string;
  statusColor: string;
  role: string;
  year: string;
  description: string;
  tech?: string[];
  github?: string;
  featured?: boolean;
  image?: string;
}

const projects: Project[] = [
  {
    filename: "pocket-survivor.md",
    title: "Pocket Survivor",
    status: "\u2713 COMPLETED",
    statusColor: "text-accent-green border-accent-green",
    role: "Lead Developer & Architect",
    year: "2025",
    description:
      "Full-stack expense tracker for students with emotional spending markers. Engineered to solve financial friction for day scholars by innovating beyond generic trackers \u2014 accounts for the *why* behind spending, not just the *what*.",
    tech: ["Java", "Spring Boot", "SQL"],
    github: "https://github.com/ShubhCodes21",
    featured: true,
    image: "/projects/pocket-survivor.png",
  },
  {
    filename: "menu-management.md",
    title: "Menu Management System",
    status: "\u2713 SHIPPED",
    statusColor: "text-accent-green border-accent-green",
    role: "Lead Developer",
    year: "2023",
    description:
      "Peer-to-peer task delegation platform with modular feature integration. Coordinated team strengths for smooth integration into intuitive UX.",
  },
  {
    filename: "chrome-dino.md",
    title: "Enhanced Chrome Dino Game",
    status: "\u2713 SHIPPED",
    statusColor: "text-accent-green border-accent-green",
    role: "Technical Contributor",
    year: "2024",
    description:
      "Performance-optimized browser game with advanced mechanics and optimized game logic.",
  },
];

export default function ProjectsSection() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="projects" className="px-4 py-16 max-w-4xl mx-auto" aria-label="Projects">
      <ScrollReveal>
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <span className="text-accent-green font-bold">$</span>
            <span className="text-text-primary">ls ./projects</span>
          </div>
          <div className="mt-2 pl-4 flex flex-wrap gap-3 text-syntax-string">
            {projects.map((p) => (
              <span key={p.filename}>{p.filename}</span>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <div className="space-y-4">
        {projects.map((project, i) => (
          <ScrollReveal key={project.filename} delay={i * 0.1}>
            <EditorWindow
              filename={project.filename}
              className={project.featured ? "ring-1 ring-accent-green/30" : ""}
            >
              <div className="p-4 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg text-text-bright font-bold">
                      {project.featured && (
                        <span className="text-syntax-type mr-2 text-sm font-normal">[FEATURED]</span>
                      )}
                      # {project.title}
                    </h3>
                    <div className="text-sm text-text-muted mt-1">
                      {project.role} | {project.year}
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 border rounded font-bold ${project.statusColor}`}>
                    [{project.status}]
                  </span>
                </div>

                <button
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  className="flex items-center gap-1 text-sm text-syntax-number hover:text-text-primary transition-colors mb-2"
                  aria-expanded={expanded === i}
                >
                  {expanded === i ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  {expanded === i ? "Collapse" : "Read more"}
                </button>

                {expanded === i && (
                  <div className="mt-3 space-y-3">
                    {project.image && (
                      <div className="relative w-full aspect-video rounded overflow-hidden border border-border">
                        <Image
                          src={project.image}
                          alt={`${project.title} preview`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <p className="text-text-primary leading-relaxed">{project.description}</p>

                    {project.tech && (
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="text-xs px-2 py-0.5 bg-bg-tertiary border border-border rounded text-syntax-function"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-syntax-number hover:text-syntax-string transition-colors"
                      >
                        <ExternalLink size={14} />
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </EditorWindow>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
