import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CommandPalette from "@/components/CommandPalette";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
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
  title: "Shubham Chawla — AI Systems & AgentShubham",
  description:
    "Interactive portfolio of Shubham Chawla — AI & Data Engineer at Google, creator of AgentShubham, open Model Context Protocol servers, and cloud lakehouse architectures.",
  keywords: [
    "Shubham Chawla",
    "AgentShubham",
    "AI Engineer",
    "Data Engineer",
    "Agentic AI",
    "Google",
    "BigQuery",
    "Cloud Spanner",
    "Model Context Protocol",
    "MCP",
    "GraphRAG",
    "Google ADK",
  ],
  authors: [{ name: "Shubham Chawla" }],
  openGraph: {
    title: "Shubham Chawla — AI Systems & AgentShubham",
    description:
      "Builds autonomous agents that think and data pipelines that don't blink. AI & Data Engineer at Google.",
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
      className={`${bricolage.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F7F4] text-[#0D0D0F] selection:bg-[#E8491D] selection:text-[#FAFAF9]">
        {children}
        <CommandPalette />
      </body>
    </html>
  );
}
