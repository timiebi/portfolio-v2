import { FadeIn, RevealLines } from "@/components/fade-in";
import { eyebrowHighlight, pageTitle, sectionDescription, sectionTitle } from "@/lib/typography";

type Props = {
  /** Small kicker above the title, e.g. "Writing" */
  index: string;
  title: string;
  description?: string;
  /** For `aria-labelledby` on the parent section */
  titleId?: string;
  /** Legacy — no longer rendered */
  count?: number;
  /** `page` = poster-scale title; `section` = in-page H2 */
  size?: "page" | "section";
  /** Legacy props — accepted for older callers */
  compact?: boolean;
  align?: "start" | "center";
};

export function SectionHeading({ index, title, description, titleId, size = "page" }: Props) {
  const Tag = size === "page" ? "h1" : "h2";
  const titleClass = size === "page" ? pageTitle : sectionTitle;

  return (
    <header className="relative mb-10 min-w-0 pb-6 sm:mb-14 sm:pb-8">
      <FadeIn y={8} className="mb-5 flex items-center justify-between gap-4 sm:mb-8">
        <p className={eyebrowHighlight}>{index || "\u00a0"}</p>
        <span className="flex items-center gap-2" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-highlight" />
          <span className="h-2.5 w-2.5 bg-foreground" />
          <span className="h-2.5 w-2.5 rounded-full border border-foreground" />
        </span>
      </FadeIn>

      <div className="flex min-w-0 flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div className="flex min-w-0 items-start gap-2 sm:gap-3">
          <Tag id={titleId} className={`${titleClass} min-w-0`}>
            <RevealLines lines={[title]} animateOnMount={size === "page"} />
          </Tag>
        </div>
        {description ? (
          <FadeIn delay={0.3} className="lg:pb-3">
            <p className={`${sectionDescription} lg:text-right`}>{description}</p>
          </FadeIn>
        ) : null}
      </div>

      {/* Rule draws across */}
      <span className="absolute inset-x-0 bottom-0 block h-px origin-left animate-[rule-draw_1.4s_cubic-bezier(0.16,1,0.3,1)_0.3s_both] bg-foreground motion-reduce:animate-none" aria-hidden />
    </header>
  );
}
