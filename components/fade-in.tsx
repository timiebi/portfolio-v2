"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { ReactNode } from "react";

export const easeSoft = [0.16, 1, 0.3, 1] as const;

/** Scroll reveal — soft rise with a light blur that clears. */
export function FadeIn({
  children,
  className,
  delay = 0,
  y = 22,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1, delay, ease: easeSoft }}
    >
      {children}
    </motion.div>
  );
}

/** Line-by-line headline reveal: each line slides up out of a mask. */
export function RevealLines({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  animateOnMount = false,
}: {
  lines: readonly ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  /** Hero: play on load instead of on scroll */
  animateOnMount?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          {reduce ? (
            <span className={`block ${lineClassName}`}>{line}</span>
          ) : (
            <motion.span
              className={`block ${lineClassName}`}
              initial={{ y: "105%" }}
              {...(animateOnMount
                ? { animate: { y: "0%" } }
                : { whileInView: { y: "0%" }, viewport: { once: true, amount: 0.6 } })}
              transition={{ duration: 1.1, delay: delay + i * 0.09, ease: easeSoft }}
            >
              {line}
            </motion.span>
          )}
        </span>
      ))}
    </span>
  );
}
