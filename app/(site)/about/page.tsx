import type { Metadata } from "next";
import { AboutSection } from "@/components/about-section";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Timiebi Nicholas Kosu — Senior Software Engineer working with Next.js, React, TypeScript and AI, with a focus on performance and products people can actually use.",
};

export default function AboutPage() {
  return <AboutSection />;
}
