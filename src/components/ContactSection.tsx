"use client";

import { Mail, Phone, Code2, Link } from "lucide-react";
import TerminalWindow from "./TerminalWindow";
import ScrollReveal from "./ScrollReveal";

const contacts = [
  {
    command: "contact --method email",
    value: "shubhagarwalval21@gmail.com",
    href: "mailto:shubhagarwalval21@gmail.com",
    icon: Mail,
  },
  {
    command: "contact --method phone",
    value: "+91 9219432226",
    href: "tel:+919219432226",
    icon: Phone,
  },
  {
    command: "contact --method github",
    value: "github.com/ShubhCodes21",
    href: "https://github.com/ShubhCodes21",
    icon: Code2,
  },
  {
    command: "contact --method linkedin",
    value: "linkedin.com/in/shubhagarwal21",
    href: "https://linkedin.com/in/shubhagarwal21",
    icon: Link,
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="px-4 py-16 max-w-4xl mx-auto" aria-label="Contact">
      <ScrollReveal>
        <TerminalWindow title="shubh@portfolio: ~/contact">
          <div className="space-y-5">
            {contacts.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.command}>
                  <div className="flex items-center gap-2">
                    <span className="text-accent-green font-bold">$</span>
                    <span className="text-text-primary">{c.command}</span>
                  </div>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="mt-1 pl-4 flex items-center gap-2 text-syntax-string hover:text-text-bright transition-colors group"
                  >
                    <Icon size={14} className="text-text-muted group-hover:text-syntax-string transition-colors" />
                    <span className="underline underline-offset-2 decoration-border group-hover:decoration-syntax-string transition-colors">
                      {c.value}
                    </span>
                  </a>
                </div>
              );
            })}
          </div>
        </TerminalWindow>
      </ScrollReveal>
    </section>
  );
}
