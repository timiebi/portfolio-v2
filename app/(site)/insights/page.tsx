import type { Metadata } from "next";
import { ArticleCard } from "@/components/article-card";
import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Technical writing and engineering thoughts on web performance, systems integrations, and software ecosystems by Timiebi Nicholas Kosu.",
};

export default function InsightsPage() {
  const [latest, ...rest] = articles;

  return (
    <div className="min-w-0">
      <SectionHeading
        index="Writing"
        title="Insights"
        titleId="insights-heading"
        description="Part technical notes to my future self, part thoughts on building things that last."
      />

      {latest ? (
        <FadeIn delay={0.2}>
          <ArticleCard article={latest} index={0} total={articles.length} variant="feature" />
        </FadeIn>
      ) : null}

      {rest.length > 0 ? (
        <>
          <FadeIn className="mb-6 mt-20 flex items-center gap-4 sm:mt-24">
            <p className="text-[0.9375rem] font-semibold tracking-[-0.015em] text-foreground">More articles</p>
            <span className="h-px flex-1 bg-foreground/25" aria-hidden />
          </FadeIn>

          <div className="grid border-l border-t border-foreground/25 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((article, i) => (
              <FadeIn
                key={article.href}
                delay={0.08 * (i % 3)}
                className="border-b border-r border-foreground/25 transition-colors duration-700 hover:bg-surface-elevated/70"
              >
                <ArticleCard article={article} index={i + 1} total={articles.length} />
              </FadeIn>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
