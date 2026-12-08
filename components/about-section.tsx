import { BlobArt } from "@/components/blob-art";
import { FadeIn, RevealLines } from "@/components/fade-in";
import { ArrowUpRight } from "@/components/icons";
import { Magnetic } from "@/components/motion";
import { SiteBio } from "@/components/site-bio";
import { expertise } from "@/lib/expertise";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";
import { stackIconSrc } from "@/lib/stack-icons";
import { bodyLead, pageTitle, pillAccent, pillOutline } from "@/lib/typography";
import Link from "next/link";

/** Small facts, set as rounded bars */
const facts = [
  { label: "Role", value: site.role },
  { label: "Experience", value: "5+ years" },
  { label: "Off the clock", value: "Football & music" },
] as const;

export function AboutSection() {
  return (
    <section className="min-w-0" aria-labelledby="about-heading">
      <div className="grid min-w-0 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-7">
          <FadeIn y={8}>
            <p className="flex items-center gap-2 text-[0.8125rem] font-medium text-highlight-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-highlight" aria-hidden />
              Hello, I&apos;m {site.nameShort}
            </p>
          </FadeIn>
          <h1 id="about-heading" className={`${pageTitle} mt-5`}>
            <RevealLines lines={["About"]} animateOnMount />
          </h1>

          <FadeIn delay={0.2}>
            <div className={`${bodyLead} mt-8 max-w-2xl space-y-5 text-muted`}>
              <SiteBio />
            </div>

            <div className="mt-9 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap">
              <Magnetic>
                <a href={site.cv} target="_blank" rel="noopener noreferrer" className={pillAccent}>
                  <span>Download CV</span>
                  <ArrowUpRight size={15} className="transition-transform duration-500 ease-out-soft group-hover:rotate-45" />
                </a>
              </Magnetic>
              <Magnetic>
                <Link href={routes.contact} className={pillOutline}>
                  <span>Get in touch</span>
                </Link>
              </Magnetic>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1} className="mx-auto w-full max-w-[26rem] lg:col-span-5 lg:max-w-none">
          <BlobArt />
        </FadeIn>
      </div>

      {/* Facts as pill bars */}
      <ul className="mt-16 grid gap-4 sm:mt-20 md:grid-cols-3">
        {facts.map((fact, i) => (
          <li key={fact.label} className="min-w-0">
            <FadeIn delay={0.06 * i}>
              <div
                className={`flex h-16 items-center gap-3 rounded-full p-1.5 pr-6 ${
                  i === 2 ? "bg-foreground text-background" : "bg-surface-elevated text-foreground ring-1 ring-foreground/10"
                }`}
              >
                <span
                  className={`flex h-full shrink-0 items-center rounded-full px-5 text-[0.8125rem] font-semibold ${
                    i === 2 ? "bg-background/10 text-background" : "bg-foreground text-background"
                  }`}
                >
                  {fact.label}
                </span>
                <span className="h-px min-w-3 flex-1 bg-current opacity-25" aria-hidden />
                <span className="h-2 w-2 shrink-0 rounded-full bg-orange" aria-hidden />
                <span className="truncate text-[0.9375rem] font-semibold tracking-[-0.015em]">{fact.value}</span>
              </div>
            </FadeIn>
          </li>
        ))}
      </ul>

      {/* Stack */}
      <FadeIn className="mt-6">
        <div className="relative overflow-hidden rounded-[32px] bg-surface-elevated p-6 shadow-soft sm:p-9">
          <span className="absolute -right-10 -top-10 aspect-square w-32 rounded-full bg-highlight" aria-hidden />
          <span className="absolute right-16 top-24 h-3 w-3 rounded-full bg-orange" aria-hidden />
          <p className="relative text-[0.9375rem] font-semibold tracking-[-0.015em] text-foreground">Stack &amp; practice</p>
          <ul className="relative mt-6 flex flex-wrap gap-2 pr-12">
            {expertise.map((item) => (
              <li key={item.label}>
                <span className="inline-flex items-center gap-2 rounded-full bg-background/70 px-3.5 py-2 text-sm font-medium tracking-[-0.01em] text-foreground ring-1 ring-foreground/10 transition-shadow duration-500 hover:ring-highlight">
                  {item.slug ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={stackIconSrc(item.slug)} alt="" width={16} height={16} loading="lazy" decoding="async" className="shrink-0" />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-highlight" aria-hidden />
                  )}
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
    </section>
  );
}
