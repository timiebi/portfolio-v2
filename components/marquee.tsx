type Props = {
  items: readonly string[];
  className?: string;
  /** Seconds for one loop */
  duration?: number;
};

/** Full-bleed ink band with project names sliding past, divided by vermilion suns. */
export function Marquee({ items, className = "", duration = 48 }: Props) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((name, i) => (
        <li key={`${name}-${i}`} className="flex items-center">
          <span
            className={`px-6 font-display text-[clamp(2.25rem,6vw,4.75rem)] font-black uppercase leading-none tracking-[-0.055em] transition-colors duration-500 sm:px-10 ${
              i % 2 === 1 ? "text-outline text-paper/80 hover:text-paper" : "text-paper hover:text-highlight"
            }`}
          >
            {name}
          </span>
          <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-highlight sm:h-5 sm:w-5" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`marquee full-bleed overflow-hidden border-y border-paper/10 bg-ink py-6 sm:py-8 ${className}`}
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      <p className="sr-only">Projects: {items.join(", ")}</p>
      <div className="marquee-track flex w-max" aria-hidden>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
