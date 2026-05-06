import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GridSpotlight } from "@/components/GridSpotlight";
import { AgentChat } from "@/components/AgentChat";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "X-Agent — Speak to Build. Share to Connect.",
  description:
    "X-Agent is a co-built agent network. Curators stake conviction, send signals, and watch agents evolve — not from a single team. OKX × X-Agent · Curator Season 01.",
  metadataBase: new URL("https://x-agent.local"),
  openGraph: {
    title: "X-Agent — Curator Season 01",
    description:
      "Speak to Build. Share to Connect. A co-built agent network powered by OKX Agentic Wallet.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
      style={{ colorScheme: "light", overflowX: "clip", width: "100%" }}
    >
      <body
        className="min-h-full flex flex-col"
        style={{ overflowX: "clip", width: "100%", position: "relative" }}
      >
        <GridSpotlight />
        <div className="relative z-10 flex flex-col flex-1 min-h-full">
          {children}
        </div>
        <AgentChat />
      </body>
    </html>
  );
}
