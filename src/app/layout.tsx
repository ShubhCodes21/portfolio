import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shubh Agarwal — AI & Backend Engineer",
  description:
    "AI & Backend Engineer building RAG assistants, AI agents and LLM pipelines with Python, LangGraph, FastAPI and Spring Boot. Portfolio styled as a terminal/IDE interface.",
  keywords: ["Shubh Agarwal", "AI Engineer", "Backend Developer", "RAG", "LangGraph", "LLM", "Python", "Java", "Spring Boot", "Portfolio"],
  authors: [{ name: "Shubh Agarwal" }],
  openGraph: {
    title: "Shubh Agarwal — AI & Backend Engineer",
    description: "AI & Backend Engineer building RAG assistants, AI agents and LLM pipelines with Python, LangGraph, FastAPI and Spring Boot.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og",
        width: 1200,
        height: 630,
        alt: "Shubh Agarwal — AI & Backend Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubh Agarwal — AI & Backend Engineer",
    description: "AI & Backend Engineer building RAG assistants, AI agents and LLM pipelines with Python, LangGraph, FastAPI and Spring Boot.",
    images: ["/og"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
