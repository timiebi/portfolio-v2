"use client";

import { FadeIn } from "@/components/fade-in";
import {
  FileIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";
import { Marquee } from "@/components/marquee";
import { Magnetic } from "@/components/motion";
import { PortraitCollage } from "@/components/portrait-collage";
import { BioLife, BioWork, BioWriting } from "@/components/site-bio";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";
import { pillOutline } from "@/lib/typography";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import Link from "next/link";

const heroSocials = [
  { label: "GitHub", href: site.social.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
  { label: "Email", href: `mailto:${site.email}`, Icon: MailIcon },
  { label: "CV", href: site.cv, Icon: FileIcon },
] as const;

const ease = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const reduce = useReducedMotion();

  const word = "Kosu";

  return (
    <section className="relative min-w-0" aria-labelledby="hero-heading">
      {/* First screen — name, portrait and the short intro all fit in the viewport */}
      <div className="flex flex-col lg:min-h-[calc(100svh-6.5rem)]">
        <div className="grid min-w-0 flex-1 items-center gap-14 pb-12 pt-8 sm:pt-12 lg:grid-cols-12 lg:gap-10 lg:pb-5 lg:pt-0">
          <div className="flex min-w-0 flex-col justify-center lg:col-span-7">
            <h1 id="hero-heading" className="min-w-0">
              <span className="sr-only">{site.name}</span>
              <span
                aria-hidden
                className="block overflow-hidden pb-[0.04em] font-display text-[clamp(4.5rem,min(22vw,15.5svh),11rem)] font-black uppercase leading-[0.8] tracking-[-0.07em] text-foreground"
              >
                {word.split("").map((ch, i) =>
                  reduce ? (
                    <span key={i}>{ch}</span>
                  ) : (
                    <motion.span
                      key={i}
                      className="inline-block"
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 1.2, delay: 0.05 + i * 0.06, ease }}
                    >
                      {ch}
                    </motion.span>
                  ),
                )}
                <motion.span
                  className="inline-block text-highlight"
                  initial={reduce ? false : { scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.55, ease }}
                >
                  .
                </motion.span>
              </span>
              <span aria-hidden className="mt-3 flex items-baseline gap-x-4 overflow-hidden sm:mt-4">
                <motion.span
                  className="block font-serif text-[clamp(2rem,min(6.2vw,5.2svh),4rem)] italic leading-[1.02] tracking-[-0.02em] text-foreground"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.2, delay: 0.3, ease }}
                >
                  {site.nameHeadline[1]}
                </motion.span>
                <motion.span
                  className="hidden h-px flex-1 origin-left translate-y-[-0.3em] bg-foreground/40 md:block"
                  initial={reduce ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.4, delay: 0.6, ease }}
                />
              </span>
            </h1>

            <FadeIn delay={0.45} className="mt-5 sm:mt-6">
              <p className="max-w-xl font-display text-[clamp(1.3rem,2.2vw,1.7rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-foreground">
                Turning ideas into things people{" "}
                <span className="font-serif font-normal italic text-highlight-ink">can actually use</span>.
              </p>

              <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center">
                <Magnetic>
                  <Link href={routes.contact} className={pillOutline}>
                    <span>Get in touch</span>
                  </Link>
                </Magnetic>

                <ul className="flex items-center gap-2 min-[420px]:ml-2" aria-label="Social profiles">
                  {heroSocials.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <Magnetic strength={0.35}>
                        <a
                          href={href}
                          target={href.startsWith("mailto:") ? undefined : "_blank"}
                          rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                          aria-label={label}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors duration-500 ease-out-soft hover:border-highlight hover:bg-highlight hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
                        >
                          <Icon size={16} />
                        </a>
                      </Magnetic>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>

          <div className="mx-auto w-full max-w-[24rem] lg:col-span-5 lg:w-[min(100%,calc((100svh-24rem)*0.8))] lg:max-w-none lg:justify-self-end lg:pl-6">
            <PortraitCollage priority />
          </div>
        </div>

        {/* Short intro */}
        <FadeIn delay={0.7}>
          <div className="grid gap-x-10 gap-y-7 border-t border-foreground/80 pb-4 pt-6 md:grid-cols-2 lg:grid-cols-12 lg:pt-5">
            <div className="md:col-span-2 lg:col-span-5">
              <p className="flex items-center gap-2 text-[0.8125rem] font-medium text-highlight-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-highlight" aria-hidden />
                Hello, I&apos;m {site.nameShort}
              </p>
              <div className="mt-2 text-[1.05rem] font-medium leading-[1.5] tracking-[-0.015em] text-foreground text-pretty lg:text-[1.0625rem]">
                <BioWork />
              </div>
            </div>
            <div className="lg:col-span-4">
              <p className="text-[0.8125rem] font-medium text-foreground">Off the clock</p>
              <div className="mt-2 text-[0.875rem] leading-[1.55] text-muted text-pretty">
                <BioLife />
              </div>
            </div>
            <div className="lg:col-span-3">
              <p className="text-[0.8125rem] font-medium text-foreground">Writing</p>
              <div className="mt-2 text-[0.875rem] leading-[1.55] text-muted text-pretty">
                <BioWriting />
              </div>
            </div>
          </div>
        </FadeIn>
      </div>


      <Marquee items={site.trusted} className="mt-14 sm:mt-16" />
    </section>
  );
}
