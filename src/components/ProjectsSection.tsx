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
    filename: "plbn-ai-chatbot.md",
    title: "Padhoge Likhoge Banoge Nawaab",
    status: "⟳ IN-DEVELOPMENT",
    statusColor: "text-syntax-type border-syntax-type",
    role: "Developer & Architect",
    year: "2026",
    description:
      "Full-stack AI study agent with a Student State Model (Goals + Behaviour + Performance + Constraints) for real-time personalization. Behaviour-driven engine adapts study plans using spaced repetition, weak-area detection, and engagement signals. Includes modules: Summarizer (PDF/PPT → notes), VidBrief (YouTube → study material), StudyWise (adaptive plans), CodeBreaker (code explanation + viva prep), and a Memory Layer & Reflection Engine.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "MongoDB", "Vector Embeddings", "LLMs"],
    featured: true,
  },
  {
    filename: "pocket-survivor.md",
    title: "Pocket Survivor",
    status: "✓ COMPLETED",
    statusColor: "text-accent-green border-accent-green",
    role: "Developer & Architect",
    year: "2025",
    description:
      "Full-stack expense tracker for students with emotional spending markers. Engineered to solve financial friction for day scholars by innovating beyond generic trackers — accounts for the *why* behind spending, not just the *what*. Utilized AI tools to layout the backend service layer and generate comprehensive unit tests.",
    tech: ["Java", "Spring Boot", "SQL"],
    github: "https://github.com/ShubhCodes21",
    image: "/projects/pocket-survivor.png",
  },
  {
    filename: "lex-assist.md",
    title: "Lex Assist",
    status: "✓ COMPLETED",
    statusColor: "text-accent-green border-accent-green",
    role: "Team Contributor",
    year: "2026",
    description:
      "System for automated legal document analysis. Contributed backend logic for parsing, structuring, and extracting insights with NLP-based summarization and information retrieval. Features clause/entity extraction and automated summarization — designed for legal practitioners and paralegals to cut manual review time.",
    tech: ["NLP", "Backend"],
  },
  {
    filename: "network-qos.md",
    title: "Predictive Network QoS Modelling",
    status: "✓ COMPLETED",
    statusColor: "text-accent-green border-accent-green",
    role: "Research Contributor",
    year: "2025–2026",
    description:
      "Predictive modelling of network jitter using PCAP traces and ML. Built a data pipeline to extract time-based and statistical features (inter-arrival time, packet delay variation) and engineered ML models correlating traffic patterns with jitter outcomes — enabling proactive QoS optimization instead of reactive monitoring.",
    tech: ["Python", "Machine Learning", "PCAP", "Feature Engineering"],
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
