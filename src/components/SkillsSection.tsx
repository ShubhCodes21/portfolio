"use client";

import EditorWindow from "./EditorWindow";
import LineNumbers from "./LineNumbers";
import ScrollReveal from "./ScrollReveal";

type CodeLine =
  | { text: string; color: string }
  | { parts: { text: string; color: string }[] };

const K = "text-syntax-number";
const S = "text-syntax-string";
const P = "text-text-primary";

const arrayLine = (key: string, items: string[], last = false): CodeLine => ({
  parts: [
    { text: `    "${key}"`, color: K },
    { text: ": [", color: P },
    ...items.flatMap((item, i) => [
      { text: `"${item}"`, color: S },
      ...(i < items.length - 1 ? [{ text: ", ", color: P }] : []),
    ]),
    { text: last ? "]" : "],", color: P },
  ],
});

const jsonLines: CodeLine[] = [
  { text: "{", color: P },
  { parts: [{ text: '  "name"', color: K }, { text: ": ", color: P }, { text: '"shubh-agarwal"', color: S }, { text: ",", color: P }] },
  { parts: [{ text: '  "version"', color: K }, { text: ": ", color: P }, { text: '"3.0.0"', color: S }, { text: ",", color: P }] },
  { parts: [{ text: '  "dependencies"', color: K }, { text: ": {", color: P }] },
  arrayLine("languages", ["Python", "Java", "SQL"]),
  arrayLine("rag", ["Chunking", "Hybrid Search", "Reranking", "Structured Outputs"]),
  arrayLine("agents", ["LangGraph", "Tool Calling", "Human-in-the-Loop", "Guardrails"]),
  arrayLine("llm-ops", ["Prompt Engineering", "Tiered Model Routing", "Ragas", "Langfuse"]),
  arrayLine("frameworks", ["FastAPI", "LangChain", "LangGraph", "Anthropic SDK", "Spring Boot"]),
  arrayLine("ml", ["Sentence Transformers", "scikit-learn", "PyTorch", "pandas", "NumPy"]),
  arrayLine("data", ["PostgreSQL", "pgvector", "MySQL", "RabbitMQ"]),
  arrayLine("infra", ["Docker", "Docker Compose", "GitHub Actions"], true),
  { text: "  },", color: P },
  { parts: [{ text: '  "fundamentals"', color: K }, { text: ": [", color: P }] },
  { parts: [{ text: '    "Data Structures & Algorithms"', color: S }, { text: ",", color: P }] },
  { parts: [{ text: '    "Database Management Systems"', color: S }, { text: ",", color: P }] },
  { parts: [{ text: '    "Operating Systems"', color: S }, { text: ",", color: P }] },
  { parts: [{ text: '    "Computer Networks"', color: S }, { text: ",", color: P }] },
  { parts: [{ text: '    "Machine Learning"', color: S }] },
  { text: "  ]", color: P },
  { text: "}", color: P },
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
