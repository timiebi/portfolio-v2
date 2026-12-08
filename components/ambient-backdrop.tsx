/**
 * Quiet paper ground: faint vertical column rules (the Swiss grid showing through).
 * Grain is applied globally via `.grain` on <body>.
 */
export function AmbientBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="mx-auto grid h-full w-full max-w-336 grid-cols-4 px-4 sm:px-6 md:grid-cols-6 md:px-8 lg:grid-cols-12 lg:px-10">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className={`border-l border-foreground/4.5 last:border-r ${
              i < 4 ? "" : i < 6 ? "hidden md:block" : "hidden lg:block"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
