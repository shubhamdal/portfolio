import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CommandPalette from "@/components/CommandPalette";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shubham Chawla — AI & Data Engineer at Google",
  description:
    "Editorial engineering portfolio of Shubham Chawla — AI & Data Engineer at Google. Architecting multi-TB lakehouses, AgentShubham, GraphRAG engines, and Model Context Protocol (MCP) systems.",
  keywords: [
    "Shubham Chawla",
    "AgentShubham",
    "AI Engineer",
    "Data Engineer",
    "Agentic AI",
    "Google",
    "BigQuery",
    "Cloud Spanner",
    "PySpark",
    "Model Context Protocol",
    "MCP",
    "GraphRAG",
    "Google ADK",
    "LangGraph",
  ],
  authors: [{ name: "Shubham Chawla" }],
  openGraph: {
    title: "Shubham Chawla — AI & Data Engineer at Google",
    description:
      "Architecting distributed data lakehouses, AgentShubham, and production multi-agent AI systems at Google.",
    url: "https://shubhamchawla.dev",
    siteName: "Shubham Chawla",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F2EB] text-[#121314] selection:bg-[#0F5C52] selection:text-[#F5F2EB]">
        {children}
        <CommandPalette />
      </body>
    </html>
  );
}
