import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
});

const accentFont = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-accent",
});

export const metadata: Metadata = {
  title: "Pratibha Soni | AI & Software Engineer",
  description: "AI & Software engineer and researcher portfolio - showcasing signal processing, vector search, and interactive software designs.",
  keywords: ["AI Engineer", "Software Engineer", "Machine Learning", "RAG", "Signal Processing", "Portfolio", "Next.js"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} ${accentFont.variable} font-sans antialiased bg-[#161616] text-[#E8E4D8] selection:bg-[#B2D5E5] selection:text-[#161616] relative min-h-screen`}
      >
        <div className="noise-overlay" />
        <div className="dot-grid fixed inset-0 pointer-events-none z-0" />
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}
