"use client";

import { site } from "@/lib/site";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import Image from "next/image";
import { useEffect, type ReactNode } from "react";

type Props = {
  className?: string;
  priority?: boolean;
  /** Ring text on the rotating badge */
  badge?: string;
};

const ease = [0.16, 1, 0.3, 1] as const;

/** One parallax plane — moves with the pointer, scaled by depth. */
function Plane({
  mx,
  my,
  depth,
  children,
}: {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  depth: number;
  children: ReactNode;
}) {
  const x = useTransform(mx, (v) => v * depth * 26);
  const y = useTransform(my, (v) => v * depth * 20);
  return (
    <motion.div className="pointer-events-none absolute inset-0" style={{ x, y }}>
      {children}
    </motion.div>
  );
}

/** Enter: scale + fade on a soft curve, staggered by `delay`. */
function Enter({
  delay,
  reduce,
  className,
  children,
  from = 0.85,
}: {
  delay: number;
  reduce: boolean;
  className: string;
  children?: ReactNode;
  from?: number;
}) {
  return (
    <motion.span
      className={className}
      initial={reduce ? false : { scale: from, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.3, delay, ease }}
    >
      {children}
    </motion.span>
  );
}

/**
 * Poster collage: vermilion sun, arch-cropped monochrome portrait (colour returns on hover),
 * halftone field, orbit ring, scattered squares and a slowly turning type badge.
 * Layers drift at different depths with the pointer.
 */
export function PortraitCollage({
  className = "",
  priority = false,
  badge = "Software Engineer • Ideas into products • ",
}: Props) {
  const reduce = !!useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 50, damping: 20, mass: 0.7 });
  const my = useSpring(rawY, { stiffness: 50, damping: 20, mass: 0.7 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rawX, rawY]);

  return (
    <figure className={`group relative isolate aspect-[4/5] w-full select-none ${className}`}>
      {/* Sun + orbit — deepest plane */}
      <Plane mx={mx} my={my} depth={0.4}>
        <div className="absolute right-[-4%] top-[3%] aspect-square w-[80%]">
          <Enter delay={0.1} reduce={reduce} from={0.6} className="absolute inset-0 rounded-full bg-highlight" />
          <Enter delay={0.5} reduce={reduce} from={0.9} className="absolute -inset-[9%] rounded-full border border-foreground/25" />
          <span className="orbit absolute -inset-[9%]">
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground" />
          </span>
        </div>
      </Plane>

      {/* Halftone field */}
      <Plane mx={mx} my={my} depth={0.9}>
        <Enter
          delay={0.6}
          reduce={reduce}
          from={0.95}
          className="halftone halftone-fade absolute bottom-[6%] left-[-6%] h-[36%] w-[46%] text-highlight"
        />
      </Plane>

      {/* Portrait arch */}
      <Plane mx={mx} my={my} depth={0.65}>
        <motion.div
          className="pointer-events-auto absolute bottom-0 left-[15%] h-[86%] w-[60%] overflow-hidden rounded-t-full bg-surface shadow-[0_40px_80px_-40px_rgba(20,19,17,0.55)]"
          initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.5, delay: 0.25, ease }}
        >
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 1.18 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, delay: 0.25, ease }}
          >
            <Image
              src={site.portrait.src}
              alt={site.portrait.alt}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 340px, 60vw"
              className="object-cover object-[50%_20%] contrast-[1.12] grayscale transition-[filter,transform] duration-[1200ms] ease-out-soft group-hover:scale-[1.04] group-hover:grayscale-0"
            />
          </motion.div>
          <span className="pointer-events-none absolute inset-0 bg-highlight/10 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" />
        </motion.div>
      </Plane>

      {/* Confetti squares, ink block, barcode — nearest plane */}
      <Plane mx={mx} my={my} depth={1.4}>
        <Enter delay={0.9} reduce={reduce} from={0} className="absolute left-[2%] top-[38%] h-3 w-3 bg-highlight" />
        <Enter delay={0.95} reduce={reduce} from={0} className="absolute left-[7%] top-[45%] h-2 w-2 bg-highlight" />
        <Enter delay={1} reduce={reduce} from={0} className="absolute left-[2%] top-[51%] h-4 w-4 bg-foreground" />
        <Enter delay={1.05} reduce={reduce} from={0} className="float-y absolute left-[10%] top-[16%] h-5 w-5 rounded-full bg-mustard" />
        <Enter
          delay={1.1}
          reduce={reduce}
          from={0}
          className="absolute bottom-[16%] right-[6%] aspect-square w-[13%] bg-foreground transition-transform duration-1000 ease-out-soft group-hover:rotate-45"
        />
        <Enter delay={1.2} reduce={reduce} from={0.5} className="stripes absolute bottom-[2%] right-[3%] h-[10%] w-[9%] text-foreground/80" />
      </Plane>

      {/* Slowly turning badge */}
      <Plane mx={mx} my={my} depth={1.1}>
        <motion.div
          className="absolute left-[-2%] top-[-2%] aspect-square w-[27%] min-w-24"
          initial={reduce ? false : { opacity: 0, rotate: -30 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 1.6, delay: 0.8, ease }}
        >
          <svg viewBox="0 0 120 120" className="spin-slow h-full w-full text-foreground" aria-hidden>
            <defs>
              <path id="badge-ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
            </defs>
            <circle cx="60" cy="60" r="59" className="fill-background" />
            {/* textLength spreads the words evenly round the whole ring */}
            <text className="fill-current font-mono text-[9.6px] uppercase" textLength="287" lengthAdjust="spacing">
              <textPath href="#badge-ring" textLength="287" lengthAdjust="spacing">
                {badge}
              </textPath>
            </text>
          </svg>
          <span className="absolute left-1/2 top-1/2 h-[22%] w-[22%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-highlight" aria-hidden />
        </motion.div>
      </Plane>
    </figure>
  );
}
