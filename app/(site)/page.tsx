import type { Metadata } from "next";
import { FadeIn } from "@/components/fade-in";
import { HeroSection } from "@/components/hero-section";
import { ArrowUpRight } from "@/components/icons";
import { articles } from "@/lib/articles";
import { routes } from "@/lib/routes";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Timiebi Nicholas Kosu — Senior Software Engineer · Next.js, React & AI",
  description:
    "Timiebi Nicholas Kosu — Senior Software Engineer. Building accessible, high-performance products with Next.js, React, TypeScript and AI, from polished interfaces to AI-powered features.",
};

export default function HomePage() {
  const resendArticle = articles.find((article) =>
    article.href.includes("how-i-replaced-gmailapp-with-resend"),
  );
  const latestArticles = [articles[0], articles[1], resendArticle ?? articles[2]];

  return (
    <div className="space-y-20 sm:space-y-28">
      <HeroSection />

      <section id="explore" className="scroll-mt-24" aria-labelledby="latest-writing-heading">
        <FadeIn>
          <div className="flex items-end justify-between gap-6 border-b border-foreground pb-5">
            <h2
              id="latest-writing-heading"
              className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-extrabold leading-none tracking-[-0.045em] text-foreground"
            >
              Recent writing
            </h2>
          </div>
        </FadeIn>

        <ol>
          {latestArticles.map((article, i) => (
            <li key={article.href} className="relative border-b border-foreground/20">
              <FadeIn delay={0.06 + i * 0.08}>
                <a
                  href={article.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative isolate grid gap-2 overflow-hidden py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  {/* Soft fill sweeps in from the left on hover */}
                  <span
                    className="absolute inset-0 -z-10 origin-left scale-x-0 bg-surface transition-transform duration-700 ease-out-soft group-hover:scale-x-100"
                    aria-hidden
                  />
                  <span className="font-display text-[1.25rem] font-bold leading-[1.15] tracking-[-0.035em] text-foreground transition-[color,transform] duration-700 ease-out-soft group-hover:translate-x-2 group-hover:text-highlight-ink sm:col-span-9 sm:pl-2 sm:text-[1.6rem]">
                    {article.title}
                  </span>
                  <span className="flex items-center justify-between gap-3 font-mono text-[11px] text-muted sm:col-span-3 sm:justify-end sm:pr-2">
                    {article.date}
                    <ArrowUpRight
                      size={14}
                      className="text-foreground transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-highlight"
                    />
                  </span>
                </a>
              </FadeIn>
            </li>
          ))}
        </ol>

        <FadeIn className="mt-8 flex justify-end">
          <Link
            href={routes.insights}
            className="group inline-flex items-center gap-3 font-display text-xl font-bold tracking-[-0.03em] text-foreground"
          >
            All insights
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground transition-all duration-500 ease-out-soft group-hover:rotate-45 group-hover:border-highlight group-hover:bg-highlight group-hover:text-white">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}
