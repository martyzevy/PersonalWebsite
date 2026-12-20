"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

type Command = {
  id: string;
  label: string;
  group: "Navigate" | "Work" | "Connect";
  /** Extra terms the fuzzy matcher should consider but not display. */
  keywords?: string;
  /** Right-aligned affordance, e.g. the resolved value of a copy action. */
  hint?: string;
  run: () => void | Promise<void>;
};

/**
 * Subsequence match — the same rule editors use, so "aip" finds
 * "AI Playlist". Returns a score, or null when there's no match at all.
 *
 * A contiguous hit outranks any scattered subsequence by a wide margin.
 * Without that gap, a long string of prose will out-score the thing the
 * query literally names, just by containing the right letters in order.
 */
function fuzzy(haystack: string, needle: string): number | null {
  if (!needle) return 0;
  const h = haystack.toLowerCase();
  const n = needle.toLowerCase();

  const direct = h.indexOf(n);
  if (direct !== -1) {
    const atWordStart = direct === 0 || h[direct - 1] === " ";
    return 100 + (atWordStart ? 40 : 0) - direct * 0.5;
  }

  let hi = 0;
  let score = 0;
  let streak = 0;

  for (let ni = 0; ni < n.length; ni++) {
    const found = h.indexOf(n[ni], hi);
    if (found === -1) return null;
    // Consecutive characters and word-start hits are worth more.
    streak = found === hi ? streak + 1 : 0;
    score += streak * 2 + (found === 0 || h[found - 1] === " " ? 3 : 0);
    score -= (found - hi) * 0.15;
    hi = found + 1;
  }
  return score;
}

/**
 * Label and keywords are scored separately: keywords should surface a command
 * you couldn't name exactly, not outrank one you did.
 */
function rank(label: string, keywords: string | undefined, query: string): number | null {
  const inLabel = fuzzy(label, query);
  const inKeywords = keywords ? fuzzy(keywords, query) : null;
  if (inLabel === null && inKeywords === null) return null;
  return (inLabel ?? 0) * 3 + (inKeywords ?? 0) * 0.5;
}

export function CommandPalette() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const go = useCallback(
    (href: string, external = false) =>
      () => {
        close();
        if (external) window.open(href, "_blank", "noopener,noreferrer");
        else router.push(href);
      },
    [close, router],
  );

  const copy = useCallback((text: string, id: string) => async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  }, []);

  const commands = useMemo<Command[]>(
    () => [
      { id: "home", label: "Home", group: "Navigate", run: go("/") },
      { id: "work", label: "All work", group: "Navigate", keywords: "projects index", run: go("/work") },
      { id: "about", label: "About", group: "Navigate", keywords: "bio background", run: go("/about") },
      { id: "personal", label: "Off the clock", group: "Navigate", keywords: "personal photos fun hobbies ski travel dog afk", run: go("/about#off-the-clock") },

      ...projects.map<Command>((p) => ({
        id: `p-${p.slug}`,
        label: p.title,
        group: "Work",
        keywords: `${p.summary} ${p.stack.join(" ")}`,
        hint: p.year,
        run: go(`/work/${p.slug}`),
      })),

      {
        id: "email",
        label: "Copy email address",
        group: "Connect",
        keywords: "mail contact reach",
        hint: copied === "email" ? "Copied" : profile.links.email,
        run: copy(profile.links.email, "email"),
      },
      { id: "gh", label: "GitHub", group: "Connect", keywords: "code repos source", run: go(profile.links.github, true) },
      { id: "li", label: "LinkedIn", group: "Connect", keywords: "linked in", run: go(profile.links.linkedin, true) },
      { id: "cv", label: "Résumé", group: "Connect", keywords: "resume cv pdf download", run: go(profile.links.resume, true) },
    ],
    [go, copy, copied],
  );

  const results = useMemo(() => {
    const scored = commands
      .map((c) => ({ c, s: rank(c.label, c.keywords, query) }))
      .filter((r): r is { c: Command; s: number } => r.s !== null);
    // Stable within a group when unfiltered; ranked by score when searching.
    return query ? scored.sort((a, b) => b.s - a.s).map((r) => r.c) : scored.map((r) => r.c);
  }, [commands, query]);

  const grouped = useMemo(() => {
    const order: Command["group"][] = ["Navigate", "Work", "Connect"];
    const sections = order
      .map((g) => ({ group: g, items: results.filter((c) => c.group === g) }))
      .filter((g) => g.items.length > 0);

    // Unfiltered, the fixed order is the useful one. While searching it is
    // not: it would pin every Connect hit below every Work hit regardless of
    // score, so the best match could never be first. `results` is already
    // score-sorted, so a section's best match is whichever item appears
    // earliest in it.
    if (!query) return sections;
    return sections.sort(
      (a, b) => results.indexOf(a.items[0]) - results.indexOf(b.items[0]),
    );
  }, [results, query]);

  // Flat index → command, so arrow keys traverse across group boundaries.
  const flat = useMemo(() => grouped.flatMap((g) => g.items), [grouped]);

  // Global open/close shortcut.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") close();
    };
    // Lets the nav button (or anything else) open the palette without prop
    // drilling through the layout.
    const onOpen = () => setOpen(true);

    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", onOpen);
    };
  }, [close]);

  // Lock the page behind the overlay without a layout shift from the scrollbar.
  useEffect(() => {
    if (!open) return;
    const { body } = document;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    const prev = { overflow: body.style.overflow, pad: body.style.paddingRight };
    body.style.overflow = "hidden";
    if (gap > 0) body.style.paddingRight = `${gap}px`;
    inputRef.current?.focus();
    return () => {
      body.style.overflow = prev.overflow;
      body.style.paddingRight = prev.pad;
    };
  }, [open]);

  // Keep the highlighted row in view during keyboard traversal.
  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-idx="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % Math.max(flat.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i - 1 + flat.length) % Math.max(flat.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      flat[active]?.run();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.18 }}
        >
          <div
            className="absolute inset-0 bg-void/70 backdrop-blur-[3px]"
            onClick={close}
            aria-hidden
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="relative w-full max-w-xl overflow-hidden rounded-xl border border-line-strong bg-overlay shadow-2xl shadow-black/60"
            initial={reduced ? false : { opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <span className="text-ink-faint" aria-hidden>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                </svg>
              </span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  // Re-point the highlight at the new top result in the same
                  // commit, rather than correcting it in an effect afterwards.
                  setActive(0);
                }}
                placeholder="Search projects, pages, links…"
                aria-label="Search"
                aria-activedescendant={flat[active] ? `cmd-${flat[active].id}` : undefined}
                aria-controls="cmd-list"
                role="combobox"
                aria-expanded
                className="w-full bg-transparent py-4 text-[15px] text-ink outline-none placeholder:text-ink-ghost"
              />
              <kbd className="label rounded border border-line px-1.5 py-1 text-ink-ghost">ESC</kbd>
            </div>

            <div ref={listRef} id="cmd-list" role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
              {grouped.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-ink-faint">
                  No matches for “{query}”
                </p>
              )}

              {grouped.map((section) => (
                <div key={section.group} className="mb-1">
                  <div className="label px-3 pt-3 pb-1.5">{section.group}</div>
                  {section.items.map((cmd) => {
                    const idx = flat.indexOf(cmd);
                    const isActive = idx === active;
                    return (
                      <button
                        key={cmd.id}
                        id={`cmd-${cmd.id}`}
                        data-idx={idx}
                        role="option"
                        aria-selected={isActive}
                        onMouseMove={() => setActive(idx)}
                        onClick={() => cmd.run()}
                        className={`flex w-full items-center justify-between gap-4 rounded-md px-3 py-2.5 text-left text-sm transition-colors ${
                          isActive ? "bg-white/[0.06] text-ink" : "text-ink-dim"
                        }`}
                      >
                        <span className="truncate">{cmd.label}</span>
                        {cmd.hint && (
                          <span
                            className={`shrink-0 font-mono text-[11px] ${
                              copied && cmd.hint === "Copied" ? "text-signal" : "text-ink-ghost"
                            }`}
                          >
                            {cmd.hint}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 border-t border-line px-4 py-2.5">
              {[
                ["↑↓", "navigate"],
                ["↵", "open"],
                ["⌘K", "toggle"],
              ].map(([key, action]) => (
                <span key={key} className="flex items-center gap-1.5">
                  <kbd className="font-mono text-[11px] text-ink-faint">{key}</kbd>
                  <span className="text-[11px] text-ink-ghost">{action}</span>
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
