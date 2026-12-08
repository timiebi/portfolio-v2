/**
 * Type system — Swiss editorial poster
 *
 * Inter Tight  → display + body (`font-display`, `font-sans`)
 * Instrument Serif → italic accents (`font-serif italic`)
 * JetBrains Mono → dates and small meta (`font-mono`)
 *
 * Display runs heavy and tight; labels are small, sentence-case, plain.
 */

const labelUpper = "text-[0.8125rem] font-medium tracking-[-0.005em]";

/** Section kicker — accent */
export const eyebrowHighlight = `${labelUpper} text-highlight-ink`;

/** Section kicker / quiet label */
export const eyebrowMuted = `${labelUpper} text-muted`;

/** Micro label — ink */
export const microLabel = `${labelUpper} text-foreground`;

/** Footer legal, copyright */
export const monoLegal = `${labelUpper} text-muted`;

/** Quiet sentence-case meta */
export const monoFine = "font-mono text-[11px] leading-normal text-muted";

/** Secondary meta, dates in lists */
export const monoCaption = "font-mono text-[11.5px] leading-[1.5] tracking-[0.02em] text-muted";

/** Quiet inline link */
export const monoLink = `${labelUpper} text-muted`;

/** Chips / tags */
export const monoTag = "text-[0.8125rem] font-medium tracking-[-0.005em] text-foreground";

/** Project year · role */
export const projectMetaRow = `flex flex-wrap items-center gap-x-3 gap-y-1 ${labelUpper} text-muted`;

/** Poster-scale wordmark */
export const posterTitle =
  "font-display font-black uppercase leading-[0.8] tracking-[-0.065em] text-foreground";

/** Hero name — legacy export */
export const heroTitle =
  "font-display text-[clamp(2.6rem,9vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.055em] text-balance text-foreground";

/** Page title — giant */
export const pageTitle =
  "font-display text-[clamp(3rem,12.5vw,10rem)] font-black uppercase leading-[0.82] tracking-[-0.065em] text-foreground";

/** Section H2 */
export const sectionTitle =
  "font-display text-[clamp(2rem,4.6vw+0.6rem,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-balance text-foreground";

/** Card / article title */
export const cardTitle =
  "font-display text-[1.25rem] font-bold leading-[1.12] tracking-[-0.035em] text-pretty text-foreground sm:text-[1.375rem]";

/** Featured card title */
export const cardTitleLg =
  "font-display text-[1.6rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-pretty text-foreground sm:text-[2.1rem]";

/** Header wordmark */
export const brandMark =
  "font-display text-[1.0625rem] font-extrabold tracking-[-0.045em] text-foreground sm:text-[1.15rem]";

/** Hero / about lead */
export const bodyLead =
  "text-[1.0625rem] leading-[1.62] tracking-[-0.012em] text-pretty sm:text-[1.125rem]";

/** Default paragraph */
export const bodyCopy = "text-base leading-[1.65] tracking-[-0.011em] text-pretty";

/** Supporting copy */
export const bodySmall = "text-[0.9375rem] leading-[1.6] tracking-[-0.01em] text-pretty text-muted";

/** Primary nav */
export const navLink = "text-[0.875rem] font-semibold tracking-[-0.015em]";

/** Buttons */
export const buttonLabel = "text-[0.9375rem] font-semibold tracking-[-0.015em]";

/** Text links */
export const textLink = "text-sm font-semibold tracking-[-0.015em]";

/** Section heading supporting line */
export const sectionDescription =
  "w-full max-w-md text-pretty text-[0.9375rem] leading-[1.6] tracking-[-0.01em] text-muted lg:text-base";

/* ───────────── Buttons (pill system) ───────────── */

const pillBase = `group inline-flex h-12 min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-full px-6 ${buttonLabel} transition-[background-color,border-color,color,box-shadow] duration-500 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight`;

/** Accent pill — the one loud action on a screen */
export const pillAccent = `${pillBase} bg-highlight text-white hover:bg-highlight-ink`;

/** Ink pill */
export const pillInk = `${pillBase} bg-foreground text-background`;

/** Outline pill */
export const pillOutline = `${pillBase} border border-foreground/20 bg-surface-elevated/60 text-foreground hover:border-foreground/45 hover:bg-surface-elevated`;
