"use client";

import { ArrowUpRight, CloseIcon } from "@/components/icons";
import { ScrollProgress } from "@/components/motion";
import { SiteLogo } from "@/components/site-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteShell } from "@/lib/layout";
import { mainNav, routes } from "@/lib/routes";
import { site } from "@/lib/site";
import { brandMark, navLink } from "@/lib/typography";
import { useHydrated } from "@/lib/use-hydrated";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const ease = [0.16, 1, 0.3, 1] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [isOpen, setIsOpen] = useState(false);
  const mounted = useHydrated();

  // Close the menu on navigation (incl. back/forward) — adjusted during render, not in an effect
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    const html = document.documentElement;
    if (isOpen) {
      html.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      html.style.overflow = "";
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      html.style.overflow = "";
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [isOpen, lenis]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenu = () => setIsOpen(false);
  const isActive = (href: string) =>
    href === routes.home ? pathname === href : pathname.startsWith(href);

  const menu =
    mounted &&
    createPortal(
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.8, ease }}
            className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col overflow-hidden bg-ink pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-paper lg:hidden"
          >
            <motion.span
              className="pointer-events-none absolute -bottom-[18vw] -right-[24vw] aspect-square w-[78vw] rounded-full bg-highlight"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.15, ease }}
              aria-hidden
            />
            <span
              className="halftone pointer-events-none absolute bottom-[12%] left-[-6%] h-40 w-48 text-paper/25"
              aria-hidden
            />

            <div className={`relative flex min-h-16 shrink-0 items-center justify-between gap-3 border-b border-paper/15 ${siteShell}`}>
              <Link
                href={routes.home}
                onClick={closeMenu}
                className={`group/logo flex min-w-0 items-center gap-2.5 ${brandMark} text-paper`}
              >
                <SiteLogo variant="footer" className="h-9 w-9" />
                <span className="truncate">{site.brand}</span>
              </Link>
              <button
                type="button"
                onClick={closeMenu}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
                aria-label="Close main menu"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <div className={`relative flex min-h-0 flex-1 flex-col justify-between overflow-y-auto overscroll-contain py-8 ${siteShell}`}>
              <nav aria-label="Mobile navigation">
                <ul className="flex flex-col">
                  {mainNav.map((item, i) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.href} className="overflow-hidden border-b border-paper/15">
                        <motion.div
                          initial={{ y: "100%" }}
                          animate={{ y: "0%" }}
                          transition={{ delay: 0.2 + i * 0.06, duration: 0.9, ease }}
                        >
                          <Link
                            href={item.href}
                            onClick={closeMenu}
                            aria-current={active ? "page" : undefined}
                            className="group flex items-baseline gap-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
                          >
                            <span
                              className={`font-display text-[clamp(2.6rem,13vw,4.5rem)] font-black uppercase leading-[0.9] tracking-[-0.06em] transition-colors duration-500 ${
                                active ? "text-highlight" : "text-paper group-hover:text-highlight"
                              }`}
                            >
                              {item.label}
                            </span>
                          </Link>
                        </motion.div>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8, ease }}
                className="relative mt-10 space-y-2"
              >
                <p className="text-[0.875rem] font-medium text-paper/60">Or email me</p>
                <a
                  href={`mailto:${site.email}`}
                  className="block break-all font-serif text-2xl italic leading-snug text-paper transition-colors hover:text-highlight"
                >
                  {site.email}
                </a>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>,
      document.getElementById("site-overlays") ?? document.body,
    );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-foreground/80 bg-background/85 pt-[env(safe-area-inset-top)] backdrop-blur-xl backdrop-saturate-150">
        <div className={`flex min-h-16 items-stretch justify-between gap-3 ${siteShell}`}>
          <Link
            href={routes.home}
            className={`group/logo flex min-w-0 shrink items-center gap-2.5 pr-4 ${brandMark} sm:gap-3 lg:border-r lg:border-foreground/15 lg:pr-8`}
          >
            <SiteLogo className="shrink-0" />
            <span className="truncate">
              {site.brand}
              <span className="text-highlight">.</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden flex-1 lg:flex">
            <ul className="flex w-full items-stretch">
              {mainNav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="flex flex-1 border-r border-foreground/15">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex w-full items-center justify-center gap-2 overflow-hidden px-4 ${navLink} transition-colors duration-500 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-highlight ${
                        active ? "text-foreground" : "text-muted hover:text-foreground"
                      }`}
                    >
                      {/* Label rolls up on hover */}
                      <span className="relative block overflow-hidden">
                        <span className="block transition-transform duration-500 ease-out-soft group-hover:-translate-y-full">
                          {item.label}
                        </span>
                        <span className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out-soft group-hover:translate-y-0" aria-hidden>
                          {item.label}
                        </span>
                      </span>
                      {active ? (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-0 bottom-[-1px] h-[3px] bg-highlight"
                          transition={{ type: "spring", stiffness: 380, damping: 36 }}
                          aria-hidden
                        />
                      ) : (
                        <span
                          className="absolute inset-x-0 bottom-[-1px] h-[3px] origin-left scale-x-0 bg-highlight/40 transition-transform duration-500 ease-out-soft group-hover:scale-x-100"
                          aria-hidden
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3 lg:pl-6">
            <ThemeToggle />
            <Link
              href={routes.contact}
              className="group hidden h-10 items-center gap-2 rounded-full bg-foreground pl-4 pr-1.5 text-[0.8125rem] font-semibold tracking-[-0.01em] text-background xl:inline-flex"
            >
              Let&apos;s talk
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-highlight text-white transition-transform duration-500 ease-out-soft group-hover:rotate-45">
                <ArrowUpRight size={13} />
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="flex h-10 items-center gap-2 rounded-full border border-foreground/25 pl-4 pr-3 text-[0.8125rem] font-semibold text-foreground transition-colors duration-500 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight lg:hidden"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label="Open main menu"
            >
              <span aria-hidden>Menu</span>
              <span className="flex w-4 flex-col gap-[4px]" aria-hidden>
                <span className="h-[1.5px] w-4 bg-current" />
                <span className="h-[1.5px] w-2.5 bg-current" />
              </span>
            </button>
          </div>
        </div>
        <ScrollProgress />
      </header>
      {menu}
    </>
  );
}
