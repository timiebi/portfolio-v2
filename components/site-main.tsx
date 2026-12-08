"use client";

import { siteShell } from "@/lib/layout";
import { usePathname } from "next/navigation";

export function SiteMain({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <main
      className={`${siteShell} min-w-0 flex-1 ${
        isHome ? "pb-24 pt-4 sm:pb-32 sm:pt-6" : "pb-24 pt-10 sm:pb-32 sm:pt-14 lg:pt-16"
      }`}
    >
      {children}
    </main>
  );
}
