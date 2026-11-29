"use client";

import EditorWindow from "./EditorWindow";
import LineNumbers from "./LineNumbers";
import ScrollReveal from "./ScrollReveal";

type CodeLine =
  | { text: string; color: string }
  | { parts: { text: string; color: string }[] };

const codeLines: CodeLine[] = [
  { text: "// about.ts", color: "text-syntax-comment" },
  { text: "", color: "" },
  {
    parts: [
      { text: "const ", color: "text-syntax-keyword" },
      { text: "developer", color: "text-text-bright" },
      { text: " = {", color: "text-text-primary" },
    ],
  },
  {
    parts: [
      { text: '  name: ', color: "text-syntax-string" },
      { text: '"Shubh Agarwal"', color: "text-syntax-string" },
      { text: ",", color: "text-text-primary" },
    ],
  },
  {
    parts: [
      { text: '  role: ', color: "text-syntax-string" },
      { text: '"AI & Backend Engineer"', color: "text-syntax-string" },
      { text: ",", color: "text-text-primary" },
    ],
  },
  {
    parts: [
      { text: "  focus: ", color: "text-text-primary" },
      { text: '["RAG", "AI Agents", "LLM Evaluation", "Backend Systems"]', color: "text-syntax-string" },
      { text: ",", color: "text-text-primary" },
    ],
  },
  {
    parts: [
      { text: "  traits: ", color: "text-text-primary" },
      { text: "[", color: "text-text-primary" },
    ],
  },
  { text: '    "problem-driven",', color: "text-syntax-string" },
  { text: '    "fast executor",', color: "text-syntax-string" },
  { text: '    "strong ownership"', color: "text-syntax-string" },
  { text: "  ],", color: "text-text-primary" },
  {
    parts: [
      { text: '  mission: ', color: "text-text-primary" },
      { text: '"Building reliable LLM-powered systems that are "', color: "text-syntax-string" },
      { text: " +", color: "text-text-primary" },
    ],
  },
  {
    parts: [
      { text: '           ', color: "" },
      { text: '"grounded, evaluated and production-ready."', color: "text-syntax-string" },
      { text: ",", color: "text-text-primary" },
    ],
  },
  {
    parts: [
      { text: '  availableFor: ', color: "text-text-primary" },
      { text: '"Full-time roles \u00b7 Internships"', color: "text-syntax-string" },
    ],
  },
  { text: "};", color: "text-text-primary" },
  { text: "", color: "" },
  {
    parts: [
      { text: "export ", color: "text-syntax-keyword" },
      { text: "default ", color: "text-syntax-keyword" },
      { text: "developer;", color: "text-text-bright" },
    ],
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="px-4 py-16 max-w-4xl mx-auto" aria-label="About me">
      <ScrollReveal>
        <EditorWindow filename="about.ts">
          <div className="flex p-4">
            <LineNumbers count={codeLines.length} />
            <pre className="text-sm leading-[1.6] overflow-x-auto">
              {codeLines.map((line, i) => (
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
