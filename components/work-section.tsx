"use client";

import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { projectsGridShell } from "@/lib/layout";
import { projects } from "@/lib/projects";
import { motion } from "framer-motion";

export type WorkSectionProps = {
  kicker?: string;
  title?: string;
  description?: string;
  titleId?: string;
  align?: "start" | "center";
};

const ease = [0.16, 1, 0.3, 1] as const;

export function WorkSection({ title = "Projects", titleId = "project-heading" }: WorkSectionProps) {
  return (
    <section className="min-w-0" aria-labelledby={titleId}>
      <SectionHeading index="" title={title === "Project" ? "Projects" : title} titleId={titleId} />

      <div className={projectsGridShell}>
        <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 sm:gap-y-20">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 32, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, ease, delay: (i % 2) * 0.08 }}
              className={i % 2 === 1 ? "sm:mt-24" : ""}
            >
              <ProjectCard project={project} priority={i < 2} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
