/**
 * Generative poster covers for articles (they ship without artwork).
 * Each variant is a small Swiss-collage composition: circles, arches, squares,
 * halftone fields — keyed by index so a given article keeps its cover.
 */

type Props = {
  index: number;
  /** Large word set into the poster */
  word: string;
  className?: string;
};

const VARIANTS = 6;

export function PosterCover({ index, word, className = "" }: Props) {
  const v = ((index % VARIANTS) + VARIANTS) % VARIANTS;

  return (
    <div className={`relative isolate overflow-hidden ring-1 ring-inset ring-black/10 ${GROUND[v]} ${className}`} aria-hidden>
      <Composition v={v} />

      <p
        className={`absolute inset-x-0 bottom-0 z-10 p-3.5 font-display text-[clamp(1.6rem,4.4vw,2.35rem)] font-black uppercase leading-[0.84] tracking-[-0.06em] sm:p-4 ${WORD[v]}`}
      >
        {word}
        <span className="text-highlight">.</span>
      </p>
    </div>
  );
}

const GROUND = [
  "bg-[#e9e3d8]",
  "bg-[#151412]",
  "bg-[#e2492a]",
  "bg-[#2f4a3f]",
  "bg-[#f1ede6]",
  "bg-[#e0a526]",
] as const;

const WORD = [
  "text-[#141311]",
  "text-[#ece7de]",
  "text-[#ece7de] [&>span]:text-[#141311]",
  "text-[#ece7de]",
  "text-[#141311]",
  "text-[#141311] [&>span]:text-[#ece7de]",
] as const;

/* Shared hover easing — slow and soft */
const move = "transition-transform duration-[1200ms] ease-out-soft";

function Composition({ v }: { v: number }) {
  switch (v) {
    // Paper · big vermilion sun, ink square, halftone
    case 0:
      return (
        <>
          <span className={`absolute -right-[12%] -top-[18%] aspect-square w-[72%] rounded-full bg-[#e2492a] ${move} group-hover:scale-110`} />
          <span className={`absolute left-[10%] top-[30%] h-[18%] w-[13%] bg-[#141311] ${move} group-hover:rotate-45`} />
          <span className="halftone halftone-fade absolute bottom-[22%] left-[38%] h-[34%] w-[44%] text-[#e2492a]" />
          <span className={`absolute left-[30%] top-[22%] h-2.5 w-2.5 rounded-full bg-[#e0a526] ${move} group-hover:-translate-y-2`} />
        </>
      );
    // Ink · rising half-sun, orbit line, mustard dot
    case 1:
      return (
        <>
          <span className={`absolute -bottom-[38%] left-1/2 aspect-square w-[88%] -translate-x-1/2 rounded-full bg-[#e2492a] ${move} group-hover:-translate-y-[6%]`} />
          <span className="absolute left-1/2 top-[14%] aspect-square w-[64%] -translate-x-1/2 rounded-full border border-[#ece7de]/25" />
          <span className={`absolute right-[18%] top-[22%] h-3 w-3 rounded-full bg-[#e0a526] ${move} group-hover:translate-x-2`} />
          <span className="stripes absolute left-[9%] top-[30%] h-[22%] w-[7%] text-[#ece7de]/45" />
        </>
      );
    // Vermilion · ink arch, paper moon
    case 2:
      return (
        <>
          <span className={`absolute bottom-0 left-[14%] h-[74%] w-[46%] rounded-t-full bg-[#141311] ${move} group-hover:-translate-y-[4%]`} />
          <span className={`absolute right-[14%] top-[20%] aspect-square w-[22%] rounded-full bg-[#ece7de] ${move} group-hover:translate-y-2`} />
          <span className="halftone absolute right-[8%] top-[46%] h-[22%] w-[30%] text-[#141311]/70" />
        </>
      );
    // Forest · mustard slab, vermilion sun
    case 3:
      return (
        <>
          <span className="absolute right-[10%] top-[10%] h-[64%] w-[40%] bg-[#e0a526]" />
          <span className={`absolute left-[16%] top-[22%] aspect-square w-[40%] rounded-full bg-[#e2492a] ${move} group-hover:translate-x-[8%]`} />
          <span className="absolute inset-x-0 top-[66%] h-px bg-[#ece7de]/35" />
          <span className="stripes-h absolute inset-x-[10%] top-[70%] h-[10%] text-[#ece7de]/20" />
        </>
      );
    // Paper · concentric rings, a single red point
    case 4:
      return (
        <>
          {[86, 66, 46, 26].map((w) => (
            <span
              key={w}
              className="absolute left-[58%] top-[42%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#141311]/30"
              style={{ width: `${w}%` }}
            />
          ))}
          <span className={`absolute left-[58%] top-[42%] h-[11%] w-[11%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e2492a] ${move} group-hover:scale-150`} />
          <span className="absolute left-[10%] top-[26%] h-3 w-3 bg-[#141311]" />
          <span className="absolute left-[16%] top-[34%] h-2 w-2 bg-[#e2492a]" />
        </>
      );
    // Mustard · ink circle, vermilion square, halftone
    default:
      return (
        <>
          <span className={`absolute left-[12%] top-[16%] aspect-square w-[54%] rounded-full bg-[#141311] ${move} group-hover:scale-105`} />
          <span className={`absolute right-[14%] top-[40%] aspect-square w-[24%] bg-[#e2492a] ${move} group-hover:rotate-12`} />
          <span className="halftone-lg halftone-fade absolute left-[40%] top-[8%] h-[30%] w-[50%] text-[#141311]/60" />
        </>
      );
  }
}
