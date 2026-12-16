import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "@/styles/globals.css";

const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://tayyab-janjua-portfolio.vercel.app";
const TITLE = "Tayyab Ahmed Janjua, Full Stack Engineer (AI and DevOps)";
const DESCRIPTION =
  "Full Stack Engineer at Rplced. React and TypeScript front ends, Python and Node back ends, multi-agent LLM systems, and the Docker and CI/CD pipelines that deploy them.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL, siteName: "Tayyab Ahmed Janjua", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#F3F0E8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="font-sans text-body bg-bg text-text antialiased">
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
