import { SmoothScroll } from "@/components/smooth-scroll";
import { ThemeProvider } from "@/components/theme-provider";
import { fontVariables } from "@/lib/fonts";
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: "Timiebi Nicholas Kosu — Senior Software Engineer · Next.js, React & AI",
    template: "%s · Timiebi Nicholas Kosu",
  },
  description:
    "Timiebi Nicholas Kosu — Senior Software Engineer building fast, accessible products with Next.js, React, TypeScript and AI. From polished interfaces to AI-powered features and workflows.",
  keywords: [
    "Timiebi Nicholas Kosu",
    "Senior Frontend Engineer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "UI/UX Designer",
    "Web Performance Engineer",
    "Accessibility Specialist",
    "TypeScript",
    "AI",
    "AI Engineer",
    "AI Integrations",
    "AI Agents",
    "LLM Applications",
    "Claude",
    "MCP",
  ],
  authors: [{ name: "Timiebi Nicholas Kosu" }],
  creator: "Timiebi Nicholas Kosu",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Timiebi Nicholas Kosu — Senior Software Engineer · Next.js, React & AI",
    description:
      "Senior Software Engineer working with Next.js, React, TypeScript and AI — polished interfaces, fast performance and AI-powered features.",
    siteName: "Timiebi Nicholas Kosu Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Timiebi Nicholas Kosu — Senior Software Engineer · Next.js, React & AI",
    description:
      "Senior Software Engineer working with Next.js, React, TypeScript and AI — polished interfaces, fast performance and AI-powered features.",
  },
  robots: {
    index: true,
    follow: true,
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
      suppressHydrationWarning
      className={`${fontVariables} h-full`}
    >
      <head>
        <link rel="preconnect" href="https://cdn.simpleicons.org" />
      </head>
      <body className="grain relative min-h-full min-w-0 overflow-x-hidden bg-background pb-[env(safe-area-inset-bottom)] text-foreground font-sans antialiased [text-size-adjust:100%]">
        <ThemeProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
        <div id="site-overlays" />
      </body>
    </html>
  );
}
