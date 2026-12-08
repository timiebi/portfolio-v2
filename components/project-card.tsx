"use client";

import { ArrowUpRight } from "@/components/icons";
import { ProjectVideo } from "@/components/project-video";
import type { Project } from "@/lib/projects";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import Image from "next/image";

type Props = {
  project: Project;
  priority?: boolean;
};

function externalLinkProps(href: string) {
  if (!href.startsWith("http")) return {};
  return { target: "_blank" as const, rel: "noopener noreferrer" };
}

const ease = [0.16, 1, 0.3, 1] as const;

export function ProjectCard({ project, priority = false }: Props) {
  const reduce = useReducedMotion();
  const width = project.imageWidth ?? 1600;
  const height = project.imageHeight ?? 900;

  return (
    <article className="group relative min-w-0">
      <a
        href={project.href}
        className="block rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
        {...externalLinkProps(project.href)}
      >
        {/* Media — wipes open from the bottom, image settles from a slight zoom */}
        <motion.div
          className="relative overflow-hidden rounded-[22px] bg-ink ring-1 ring-foreground/10"
          initial={reduce ? false : { clipPath: "inset(22% 0% 0% 0% round 22px)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 22px)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.3, ease }}
        >
          <motion.div
            className="aspect-[16/10] w-full overflow-hidden [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:object-top [&_video]:h-full [&_video]:w-full [&_video]:object-cover [&_video]:object-top"
            initial={reduce ? false : { scale: 1.12 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.6, ease }}
          >
            <div className="h-full w-full transition-transform duration-[1200ms] ease-out-soft group-hover:scale-[1.04]">
              {project.video ? (
                <ProjectVideo
                  src={project.video}
                  poster={project.image}
                  width={width}
                  height={height}
                  label={`${project.title} preview`}
                />
              ) : project.image ? (
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  width={width}
                  height={height}
                  sizes="(min-width: 1024px) 640px, (min-width: 640px) 50vw, 100vw"
                  priority={priority}
                />
              ) : (
                <div className={`h-full w-full bg-linear-to-br ${project.visual}`} aria-hidden />
              )}
            </div>
          </motion.div>

          {/* Corner registration marks */}
          <span className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r-2 border-t-2 border-highlight" aria-hidden />
          <span className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b-2 border-l-2 border-highlight opacity-0 transition-opacity duration-700 group-hover:opacity-100" aria-hidden />

          {/* Hover action */}
          <span
            className="absolute bottom-4 right-4 flex h-12 w-12 translate-y-3 scale-75 items-center justify-center rounded-full bg-highlight text-white opacity-0 transition-all duration-700 ease-out-soft group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
            aria-hidden
          >
            <ArrowUpRight size={18} />
          </span>
        </motion.div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <h3 className="flex min-w-0 items-baseline gap-3 font-display text-[1.5rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-foreground sm:text-[1.75rem]">
            <span className="relative">
              {project.title}
              <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-highlight transition-transform duration-700 ease-out-soft group-hover:scale-x-100" aria-hidden />
            </span>
          </h3>
          <span className="shrink-0 pt-1.5 font-mono text-[11px] tracking-[0.06em] text-muted">{project.year}</span>
        </div>
      </a>

      <p className="mt-1.5 text-[0.875rem] font-medium tracking-[-0.01em] text-muted">{project.role}</p>
      <p className="mt-3 max-w-xl text-[0.9375rem] leading-[1.6] tracking-[-0.01em] text-muted">{project.description}</p>
    </article>
  );
}
