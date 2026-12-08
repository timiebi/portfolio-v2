type Props = {
  className?: string;
  /** `header` sits on paper; `footer` sits on ink (footer, mobile menu) */
  variant?: "header" | "footer";
};

/**
 * "T." monogram — a bold geometric T on an ink tile, with a vermilion full stop,
 * echoing the "Timiebi." wordmark and the "KOSU." headline.
 * The dot nudges on hover when the parent has `group/logo`.
 */
export function SiteLogo({ className = "", variant = "header" }: Props) {
  const size = variant === "footer" ? "h-11 w-11 sm:h-12 sm:w-12" : "h-9 w-9 shrink-0 sm:h-10 sm:w-10";
  const plate = variant === "footer" ? "fill-paper" : "fill-foreground";
  const letter = variant === "footer" ? "fill-ink" : "fill-background";

  return (
    <svg
      className={`${size} ${className}`.trim()}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect x="1" y="1" width="38" height="38" rx="11" className={plate} />
      {/* T */}
      <rect x="8.5" y="10" width="18" height="5" rx="0.6" className={letter} />
      <rect x="15" y="10" width="5" height="20" rx="0.6" className={letter} />
      {/* Full stop */}
      <circle
        cx="28.5"
        cy="26.5"
        r="3.6"
        className="fill-highlight transition-transform duration-700 ease-out-soft [transform-box:fill-box] [transform-origin:center] group-hover/logo:-translate-y-1 group-hover/logo:scale-110"
      />
    </svg>
  );
}
