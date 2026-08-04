import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

const SITE_URL = "https://tayyabjanjua.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tayyab Ahmed Janjua — Software Engineer / Agentic AI",
  description:
    "Software Engineering student building agentic AI systems, RAG pipelines, and the DevOps infrastructure that ships them.",
  openGraph: {
    title: "Tayyab Ahmed Janjua — Software Engineer / Agentic AI",
    description:
      "Software Engineering student building agentic AI systems, RAG pipelines, and DevOps infrastructure.",
    url: SITE_URL,
    siteName: "Tayyab Ahmed Janjua",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tayyab Ahmed Janjua — Software Engineer / Agentic AI",
    description: "Agentic AI systems, RAG pipelines, DevOps infrastructure.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="font-body bg-bg text-text antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
