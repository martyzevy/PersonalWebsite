"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { profile } from "@/content/profile";
import { Magnetic } from "@/components/primitives/Magnetic";

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/about#off-the-clock", label: "Off the clock" },
];

export function Nav() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [condensed, setCondensed] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setCondensed(y > 24));

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-[120] transition-colors duration-500"
      animate={{
        backgroundColor: condensed ? "rgba(10,10,12,0.72)" : "rgba(10,10,12,0)",
        borderBottomColor: condensed ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0)",
      }}
      style={{ borderBottomWidth: 1, backdropFilter: condensed ? "blur(12px)" : "none" }}
    >
      <nav className="gutter flex h-16 items-center justify-between" aria-label="Main">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight"
        >
          <span className="relative flex h-1.5 w-1.5">
            {profile.availability.open && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
            )}
            <span
              className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                profile.availability.open ? "bg-signal" : "bg-ink-ghost"
              }`}
            />
          </span>
          <span className="text-ink">{profile.name}</span>
        </Link>

        <div className="flex items-center gap-1">
          {NAV.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Magnetic key={item.href} strength={4}>
                <Link
                  href={item.href}
                  className={`rounded-md px-3 py-2 text-sm transition-colors ${
                    active ? "text-ink" : "text-ink-dim hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </Magnetic>
            );
          })}

          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("palette:open"))}
            aria-label="Open command palette"
            className="ml-2 flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5 text-ink-faint transition-colors hover:border-line-strong hover:text-ink-dim"
          >
            <span className="font-mono text-[11px]">⌘K</span>
          </button>
        </div>
      </nav>
    </motion.header>
  );
}
