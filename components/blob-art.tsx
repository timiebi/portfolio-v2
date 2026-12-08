"use client";

import { useReducedMotion } from "@/lib/use-reduced-motion";
import { motion, type Transition } from "framer-motion";
import { useId } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

type Props = {
  className?: string;
  /** Mirror the composition left–right */
  flip?: boolean;
};

/**
 * Abstract collage: red + ink blobs meeting on a seam, an orange sun, a "signal"
 * disc, and thin node-and-line wiring. Colours follow the theme tokens.
 */
export function BlobArt({ className = "", flip = false }: Props) {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const redClip = `red-${uid}`;
  const discClip = `disc-${uid}`;

  /* Animation helpers — all collapse to static when motion is reduced */
  const draw = (delay: number, duration = 1.4) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true },
          transition: { duration, delay, ease } as Transition,
        };

  const pop = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { scale: 0, opacity: 0 },
          whileInView: { scale: 1, opacity: 1 },
          viewport: { once: true },
          transition: { duration: 0.9, delay, ease } as Transition,
          style: { transformBox: "fill-box" as const, transformOrigin: "center" },
        };

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { y: 40, opacity: 0, scale: 0.94 },
          whileInView: { y: 0, opacity: 1, scale: 1 },
          viewport: { once: true },
          transition: { duration: 1.4, delay, ease } as Transition,
          style: { transformBox: "fill-box" as const, transformOrigin: "center" },
        };

  const float = (distance: number, duration: number) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: { duration, repeat: Infinity, ease: "easeInOut" } as Transition,
        };

  return (
    <svg
      viewBox="0 0 400 460"
      className={`h-auto w-full overflow-visible ${flip ? "-scale-x-100" : ""} ${className}`}
      aria-hidden
    >
      <defs>
        <clipPath id={redClip}>
          <path d="M122 98C170 80 228 92 252 122V336C222 356 172 346 152 306C132 266 72 256 62 204C54 152 80 110 122 98Z" />
        </clipPath>
        <clipPath id={discClip}>
          <circle cx="372" cy="36" r="34" />
        </clipPath>
      </defs>

      {/* Striped disc, top corner */}
      <motion.g {...pop(0.2)}>
        <circle cx="372" cy="36" r="34" className="fill-foreground" />
        <g clipPath={`url(#${discClip})`}>
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={342 + i * 7} y1="0" x2={342 + i * 7} y2="72" className="stroke-background/35" strokeWidth="1.4" />
          ))}
        </g>
      </motion.g>

      {/* Wiring — left rail */}
      <motion.circle cx="40" cy="44" r="11" className="fill-orange" {...pop(0.5)} />
      <motion.circle cx="40" cy="76" r="4" className="fill-none stroke-foreground" strokeWidth="1.4" {...pop(0.6)} />
      <motion.path d="M40 80V330Q40 352 60 352" className="fill-none stroke-foreground/55" strokeWidth="1.2" {...draw(0.6, 1.8)} />

      {/* Blobs */}
      <motion.g {...float(6, 9)}>
        <motion.g {...rise(0.05)}>
          <path d="M122 98C170 80 228 92 252 122V336C222 356 172 346 152 306C132 266 72 256 62 204C54 152 80 110 122 98Z" className="fill-highlight" />
          <g clipPath={`url(#${redClip})`}>
            {Array.from({ length: 6 }, (_, i) => (
              <line key={i} x1="60" y1={104 + i * 6} x2="252" y2={104 + i * 6} className="stroke-background/30" strokeWidth="1.6" />
            ))}
          </g>
          <line x1="212" y1="160" x2="212" y2="258" className="stroke-foreground/70" strokeWidth="1.2" />
        </motion.g>
        <motion.g {...rise(0.15)}>
          <path d="M252 122C292 96 342 100 372 128C402 156 396 200 382 230C368 258 374 292 350 322C320 362 270 372 252 342Z" className="fill-foreground" />
          {/* Eyes + zigzag */}
          <path d="M276 172a13 13 0 0 1 26 0M332 172a13 13 0 0 1 26 0" className="fill-none stroke-background/70" strokeWidth="1.4" />
          <motion.path
            d="M282 182L304 214L330 186L350 204"
            className="fill-none stroke-orange"
            strokeWidth="1.8"
            strokeLinejoin="round"
            {...draw(0.9, 1.2)}
          />
          <motion.circle cx="282" cy="182" r="3.2" className="fill-highlight" {...pop(1.1)} />
          <motion.circle cx="330" cy="186" r="3.2" className="fill-highlight" {...pop(1.2)} />
          <motion.circle cx="350" cy="204" r="3.2" className="fill-background" {...pop(1.3)} />
          <circle cx="282" cy="262" r="3" className="fill-highlight/80" />
        </motion.g>
      </motion.g>

      {/* Vertical probe into the ink blob */}
      <motion.circle cx="336" cy="28" r="5" className="fill-none stroke-foreground" strokeWidth="1.4" {...pop(0.7)} />
      <motion.path d="M336 34V120" className="fill-none stroke-foreground/60" strokeWidth="1.2" {...draw(0.8)} />
      <motion.path d="M336 120V250" className="fill-none stroke-background/55" strokeWidth="1.2" {...draw(1)} />
      <motion.circle cx="336" cy="258" r="8" className="fill-none stroke-background/70" strokeWidth="1.4" {...pop(1.4)} />
      <motion.circle cx="300" cy="122" r="16" className="fill-highlight" {...pop(0.9)} />

      {/* Orange sun + signal disc */}
      <motion.g {...float(4, 7)}>
        <motion.circle cx="300" cy="352" r="64" className="fill-orange" {...rise(0.3)} />
        <motion.path d="M252 312L318 352" className="fill-none stroke-foreground" strokeWidth="1.2" {...draw(1.1, 0.8)} />
        <motion.circle cx="318" cy="352" r="4" className="fill-foreground" {...pop(1.5)} />
      </motion.g>

      <motion.g {...rise(0.25)}>
        <circle cx="200" cy="308" r="60" className="fill-foreground" />
        <circle cx="200" cy="308" r="7" className="fill-none stroke-background" strokeWidth="2" />
        {[16, 25].map((r, i) => (
          <motion.path
            key={r}
            d={`M${200 - r * 0.64} ${308 - r * 0.77}A${r} ${r} 0 0 0 ${200 - r * 0.64} ${308 + r * 0.77}M${200 + r * 0.64} ${308 - r * 0.77}A${r} ${r} 0 0 1 ${200 + r * 0.64} ${308 + r * 0.77}`}
            className="fill-none stroke-background"
            strokeWidth="2"
            strokeLinecap="round"
            {...(reduce
              ? {}
              : {
                  animate: { opacity: [0.35, 1, 0.35] },
                  transition: { duration: 2.6, repeat: Infinity, delay: i * 0.45, ease: "easeInOut" } as Transition,
                })}
          />
        ))}
      </motion.g>

      {/* Left cluster */}
      <motion.g {...float(5, 8)}>
        <motion.circle cx="82" cy="282" r="18" className="fill-foreground" {...pop(0.6)} />
        <motion.circle cx="128" cy="356" r="34" className="fill-highlight" {...pop(0.7)} />
        <motion.circle cx="148" cy="226" r="7" className="fill-highlight" {...pop(0.85)} />
        <motion.circle cx="106" cy="232" r="5" className="fill-foreground" {...pop(0.9)} />
        <motion.circle cx="60" cy="352" r="10" className="fill-highlight" {...pop(0.95)} />
        <motion.circle cx="80" cy="410" r="14" className="fill-orange" {...pop(1)} />
        <motion.circle cx="128" cy="418" r="18" className="fill-orange" {...pop(1.05)} />
        <motion.path d="M150 380L178 402" className="fill-none stroke-highlight" strokeWidth="1.2" {...draw(1.1, 0.8)} />
        <motion.path d="M96 410C102 386 124 380 138 392" className="fill-none stroke-highlight" strokeWidth="1.2" {...draw(1.2, 0.9)} />
        <motion.circle cx="178" cy="404" r="4.5" className="fill-foreground" {...pop(1.3)} />
      </motion.g>

      {/* Long curve out of the disc */}
      <motion.path d="M150 344C120 392 76 430 22 440" className="fill-none stroke-foreground/45" strokeWidth="1.2" {...draw(1, 1.6)} />

      {/* Scattered points */}
      <motion.circle cx="206" cy="44" r="4" className="fill-highlight" {...pop(0.4)} />
      <motion.circle cx="178" cy="66" r="3" className="fill-orange" {...pop(0.45)} />
      <motion.circle cx="250" cy="430" r="5" className="fill-orange" {...pop(1.2)} />
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} cx={360 + i * 13} cy={74 + i * 8} r="2.4" className="fill-highlight" {...pop(0.9 + i * 0.08)} />
      ))}
    </svg>
  );
}
