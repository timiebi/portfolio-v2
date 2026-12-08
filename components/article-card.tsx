import { ArrowUpRight } from "@/components/icons";
import { PosterCover } from "@/components/poster-cover";
import type { Article } from "@/lib/articles";
import { monoTag } from "@/lib/typography";

type Props = {
  article: Article;
  /** Stable index — drives the generative cover */
  index: number;
  /** Legacy — no longer used */
  total?: number;
  variant?: "cell" | "feature";
};

function coverWord(article: Article) {
  // First tag reads best as poster type; keep it short.
  const tag = article.tags[0] ?? "Notes";
  return tag.length > 12 ? tag.split(" ")[0] : tag;
}

export function ArticleCard({ article, index, variant = "cell" }: Props) {
  if (variant === "feature") {
    return (
      <article className="group relative grid min-w-0 gap-6 md:grid-cols-12 md:gap-10">
        <PosterCover
          index={index}
          word={coverWord(article)}
          className="aspect-[4/3] rounded-[22px] md:col-span-6 md:aspect-auto md:min-h-[24rem]"
        />
        <div className="flex min-w-0 flex-col justify-between gap-8 md:col-span-6 md:py-2">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-highlight px-3 py-1 text-[0.8125rem] font-semibold tracking-[-0.01em] text-white">
                Newest
              </span>
              <span className="font-mono text-[11px] tracking-[0.04em] text-muted">
                {article.date} · {article.readTime}
              </span>
            </div>
            <h3 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-foreground">
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="outline-hidden transition-colors duration-500 after:absolute after:inset-0 group-hover:text-highlight-ink focus-visible:underline"
              >
                {article.title}
              </a>
            </h3>
            <p className="mt-5 max-w-xl text-[1rem] leading-[1.62] tracking-[-0.01em] text-muted">{article.description}</p>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <ul className="flex flex-wrap gap-1.5" aria-label="Article topics">
              {article.tags.map((tag) => (
                <li key={tag}>
                  <span className={`inline-flex rounded-full border border-foreground/20 px-2.5 py-1 ${monoTag}`}>{tag}</span>
                </li>
              ))}
            </ul>
            <span className="inline-flex items-center gap-2.5 text-[0.9375rem] font-semibold tracking-[-0.015em] text-foreground">
              Read article
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background transition-all duration-500 ease-out-soft group-hover:rotate-45 group-hover:bg-highlight group-hover:text-white">
                <ArrowUpRight size={14} />
              </span>
            </span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex h-full min-w-0 flex-col p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] tracking-[0.04em] text-muted">{article.date}</span>
        <span className="rounded-full border border-foreground/25 px-2.5 py-0.5 text-[0.8125rem] font-medium tracking-[-0.005em] text-foreground">
          {article.tags[0]}
        </span>
      </div>

      <PosterCover index={index} word={coverWord(article)} className="aspect-[5/4] rounded-[14px]" />

      <h3 className="mt-5 font-display text-[1.3rem] font-bold leading-[1.1] tracking-[-0.035em] text-foreground transition-colors duration-500 group-hover:text-highlight-ink">
        <a
          href={article.href}
          target="_blank"
          rel="noopener noreferrer"
          className="outline-hidden after:absolute after:inset-0 focus-visible:underline"
        >
          {article.title}
        </a>
      </h3>
      <p className="mt-3 line-clamp-3 text-[0.9rem] leading-[1.58] tracking-[-0.01em] text-muted">{article.description}</p>

      <div className="mt-auto flex items-center justify-between pt-6">
        <span className="relative inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold tracking-[-0.015em] text-foreground transition-colors duration-500 group-hover:text-highlight-ink">
          Read it
          <span className="absolute -bottom-1 left-0 h-px w-full origin-left bg-foreground/30 transition-transform duration-700 ease-out-soft group-hover:scale-x-0" aria-hidden />
          <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-highlight transition-transform delay-150 duration-700 ease-out-soft group-hover:origin-left group-hover:scale-x-100" aria-hidden />
        </span>
        <span className="font-mono text-[10.5px] tracking-[0.06em] text-muted">{article.readTime}</span>
      </div>
    </article>
  );
}
