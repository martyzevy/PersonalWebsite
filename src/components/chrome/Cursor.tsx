"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type Mode = "default" | "link" | "text";

/**
 * Replaces the native pointer with a dot that trails on a spring and swells
 * into a ring over interactive elements. A `data-cursor` attribute on any
 * element overrides the mode for that subtree.
 *
 * Only mounts for fine pointers with motion enabled — the native cursor is
 * left completely alone otherwise, including the `cursor: none` rule, which
 * is why that rule keys off a class this component owns.
 */
export function Cursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const cx = useSpring(x, { stiffness: 900, damping: 45, mass: 0.25 });
  const cy = useSpring(y, { stiffness: 900, damping: 45, mass: 0.25 });

  // Gate on a real fine pointer, re-evaluated if the input device changes.
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setEnabled(mq.matches && !reduced);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [reduced]);

  useEffect(() => {
    document.documentElement.classList.toggle("has-custom-cursor", enabled);
    return () => document.documentElement.classList.remove("has-custom-cursor");
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const el = (e.target as HTMLElement)?.closest?.(
        "a, button, [role='button'], input, textarea, [data-cursor]",
      ) as HTMLElement | null;

      if (!el) return setMode("default");
      const override = el.dataset.cursor as Mode | undefined;
      if (override) return setMode(override);
      setMode(el.matches("input, textarea") ? "text" : "link");
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = mode === "link" ? 42 : mode === "text" ? 3 : 8;
  const height = mode === "text" ? 26 : size;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[200] will-change-transform"
      style={{ x: cx, y: cy }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full"
        animate={{
          width: size,
          height,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.82 : 1,
          borderWidth: mode === "link" ? 1 : 0,
          backgroundColor:
            mode === "link" ? "rgba(91,124,250,0)" : "rgb(237,237,240)",
          borderRadius: mode === "text" ? 2 : 999,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.5 }}
        style={{ borderColor: "var(--color-accent)", borderStyle: "solid" }}
      />
    </motion.div>
  );
}
