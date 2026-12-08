import { Instrument_Serif, Inter_Tight, JetBrains_Mono } from "next/font/google";

/**
 * Type system — Swiss editorial poster:
 * - Inter Tight → display + body (`font-display`, `font-sans`)
 * - Instrument Serif → italic accents inside headlines (`font-serif`)
 * - JetBrains Mono → dates and small meta (`font-mono`)
 *
 * Inter Tight and JetBrains Mono are variable fonts: leaving `weight` out ships
 * one file per style instead of one per weight.
 */
export const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const fontVariables = `${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`;
