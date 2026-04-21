import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shubh Agarwal — Backend Developer",
  description:
    "Aspiring Backend Developer crafting scalable systems with Java & Spring Boot. Portfolio styled as a terminal/IDE interface.",
  keywords: ["Shubh Agarwal", "Backend Developer", "Java", "Spring Boot", "Portfolio"],
  authors: [{ name: "Shubh Agarwal" }],
  openGraph: {
    title: "Shubh Agarwal — Backend Developer",
    description: "Aspiring Backend Developer crafting scalable systems with Java & Spring Boot.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og",
        width: 1200,
        height: 630,
        alt: "Shubh Agarwal — Backend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubh Agarwal — Backend Developer",
    description: "Aspiring Backend Developer crafting scalable systems with Java & Spring Boot.",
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
