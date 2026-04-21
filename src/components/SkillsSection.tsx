"use client";

import EditorWindow from "./EditorWindow";
import LineNumbers from "./LineNumbers";
import ScrollReveal from "./ScrollReveal";

type CodeLine =
  | { text: string; color: string }
  | { parts: { text: string; color: string }[] };

const jsonLines: CodeLine[] = [
  { text: "{", color: "text-text-primary" },
  { parts: [{ text: '  "name"', color: "text-syntax-number" }, { text: ": ", color: "text-text-primary" }, { text: '"shubh-agarwal"', color: "text-syntax-string" }, { text: ",", color: "text-text-primary" }] },
  { parts: [{ text: '  "version"', color: "text-syntax-number" }, { text: ": ", color: "text-text-primary" }, { text: '"1.0.0"', color: "text-syntax-string" }, { text: ",", color: "text-text-primary" }] },
  { parts: [{ text: '  "dependencies"', color: "text-syntax-number" }, { text: ": {", color: "text-text-primary" }] },
  { parts: [{ text: '    "languages"', color: "text-syntax-number" }, { text: ": [", color: "text-text-primary" }, { text: '"Java 17/21"', color: "text-syntax-string" }, { text: ", ", color: "text-text-primary" }, { text: '"SQL"', color: "text-syntax-string" }, { text: "],", color: "text-text-primary" }] },
  { parts: [{ text: '    "frameworks"', color: "text-syntax-number" }, { text: ": [", color: "text-text-primary" }, { text: '"Spring Boot"', color: "text-syntax-string" }, { text: "],", color: "text-text-primary" }] },
  { parts: [{ text: '    "databases"', color: "text-syntax-number" }, { text: ": [", color: "text-text-primary" }, { text: '"PostgreSQL"', color: "text-syntax-string" }, { text: ", ", color: "text-text-primary" }, { text: '"MySQL"', color: "text-syntax-string" }, { text: "],", color: "text-text-primary" }] },
  { parts: [{ text: '    "tools"', color: "text-syntax-number" }, { text: ": [", color: "text-text-primary" }, { text: '"Git"', color: "text-syntax-string" }, { text: ", ", color: "text-text-primary" }, { text: '"Postman"', color: "text-syntax-string" }, { text: ", ", color: "text-text-primary" }, { text: '"Maven"', color: "text-syntax-string" }, { text: "],", color: "text-text-primary" }] },
  { parts: [{ text: '    "ide"', color: "text-syntax-number" }, { text: ": [", color: "text-text-primary" }, { text: '"IntelliJ IDEA"', color: "text-syntax-string" }, { text: ", ", color: "text-text-primary" }, { text: '"VS Code"', color: "text-syntax-string" }, { text: "],", color: "text-text-primary" }] },
  { parts: [{ text: '    "ai-augmented"', color: "text-syntax-number" }, { text: ": [", color: "text-text-primary" }, { text: '"GitHub Copilot"', color: "text-syntax-string" }, { text: ", ", color: "text-text-primary" }, { text: '"ChatGPT"', color: "text-syntax-string" }, { text: "]", color: "text-text-primary" }] },
  { text: "  },", color: "text-text-primary" },
  { parts: [{ text: '  "fundamentals"', color: "text-syntax-number" }, { text: ": [", color: "text-text-primary" }] },
  { parts: [{ text: '    "Data Structures & Algorithms"', color: "text-syntax-string" }, { text: ",", color: "text-text-primary" }] },
  { parts: [{ text: '    "Computational & Discrete Mathematics"', color: "text-syntax-string" }] },
  { text: "  ]", color: "text-text-primary" },
  { text: "}", color: "text-text-primary" },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="px-4 py-16 max-w-4xl mx-auto" aria-label="Skills">
      <ScrollReveal>
        <div className="mb-4">
          <div className="flex items-center gap-2">
            <span className="text-accent-green font-bold">$</span>
            <span className="text-text-primary">cat package.json</span>
          </div>
        </div>

        <EditorWindow filename="package.json">
          <div className="flex p-4">
            <LineNumbers count={jsonLines.length} />
            <pre className="text-sm leading-[1.6] overflow-x-auto">
              {jsonLines.map((line, i) => (
                <div key={i}>
                  {"parts" in line ? (
                    (line as { parts: { text: string; color: string }[] }).parts.map((part, j) => (
                      <span key={j} className={part.color}>{part.text}</span>
                    ))
                  ) : (
                    <span className={(line as { text: string; color: string }).color}>
                      {(line as { text: string; color: string }).text || "\u00a0"}
                    </span>
                  )}
                </div>
              ))}
            </pre>
          </div>
        </EditorWindow>
      </ScrollReveal>
    </section>
  );
}
