"use client";

import { FadeIn } from "@/components/fade-in";
import { ArrowUp, ArrowUpRight } from "@/components/icons";
import { Magnetic } from "@/components/motion";
import { siteShell } from "@/lib/layout";
import { mainNav } from "@/lib/routes";
import { site } from "@/lib/site";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { useRef } from "react";

const label = "text-[0.8125rem] font-medium tracking-[-0.005em] text-paper/50";
const linkCls =
  "group inline-flex items-center gap-1.5 text-[0.9375rem] font-medium tracking-[-0.015em] text-paper/75 transition-colors duration-500 hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // The giant wordmark rises into place as the footer scrolls into view
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["35%", "0%"]);
  const sunY = useTransform(scrollYProgress, [0, 1], ["-20%", "0%"]);

  const handleScrollToTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const online = [
    { label: "GitHub", href: site.social.github },
    { label: "LinkedIn", href: site.social.linkedin },
    { label: "Resume", href: site.cv },
    { label: "Email", href: `mailto:${site.email}` },
  ];

  return (
    <footer ref={ref} className="relative isolate overflow-hidden border-t border-paper/10 bg-ink text-paper">
      {/* Composition */}
      <motion.span
        className="pointer-events-none absolute -right-[8vw] top-[-14vw] -z-10 aspect-square w-[34vw] min-w-36 rounded-full bg-highlight max-sm:-right-16 max-sm:-top-20"
        style={reduce ? undefined : { y: sunY }}
        aria-hidden
      />
      <span
        className="halftone pointer-events-none absolute bottom-[14vw] left-[-2vw] -z-10 h-40 w-56 text-paper/15"
        aria-hidden
      />

      <div className={`pt-16 sm:pt-20 ${siteShell}`}>
        <FadeIn className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-12 lg:gap-10">
          <div className="col-span-2 lg:col-span-5">
            <p className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
              {site.name}
              <span className="text-highlight">.</span>
            </p>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-[1.6] tracking-[-0.01em] text-paper/60">
              {site.role}. Turning ideas into things people{" "}
              <span className="font-serif text-[1.05em] italic text-paper/85">can actually use</span>.
            </p>
          </div>

          <nav aria-label="Site" className="lg:col-span-2 lg:col-start-7">
            <p className={label}>Pages</p>
            <ul className="mt-5 space-y-2.5">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    <span className="transition-transform duration-500 ease-out-soft group-hover:translate-x-1">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className={label}>Elsewhere</p>
            <ul className="mt-5 space-y-2.5">
              {online.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    className={linkCls}
                  >
                    {item.label}
                    <ArrowUpRight size={12} className="opacity-50 transition-all duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 flex items-start lg:col-span-2 lg:justify-end">
            <Magnetic strength={0.3}>
              <button
                type="button"
                onClick={handleScrollToTop}
                aria-label="Back to top"
                className="group flex h-14 w-14 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors duration-500 hover:border-highlight hover:bg-highlight hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
              >
                <ArrowUp size={18} className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>
          </div>
        </FadeIn>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-paper/15 py-5 sm:mt-16">
          <p className={label}>
            © {year} — {site.name}
          </p>
          <p className={label}>Thanks for stopping by.</p>
        </div>
      </div>

      {/* Giant wordmark — rises as you reach the bottom */}
      <motion.p
        aria-hidden
        style={reduce ? undefined : { y: wordY }}
        className="pointer-events-none -mb-[2.1vw] mt-6 select-none whitespace-nowrap text-center font-display text-[17vw] font-black uppercase leading-none tracking-[-0.075em] text-paper"
      >
        {site.brand}
        <span className="text-highlight">.</span>
      </motion.p>
    </footer>
  );
}
