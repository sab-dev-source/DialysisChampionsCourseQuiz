/**
 * MOTION CONFIG — shared vocabulary for the feel-pass
 * ====================================================
 * Three spring presets, stagger helpers, and reduced-motion utilities.
 * Every animated component imports from here so the motion language stays
 * consistent across the whole product.
 *
 * Spring philosophy (brief Section 24):
 *   snappy  — direct response to user action (button press, card selection)
 *   gentle  — reveals and secondary motion (panels, list items)
 *   bouncy  — celebratory moments ONLY (quiz completion, perfect score)
 *
 * prefers-reduced-motion is handled two ways:
 *   1. CSS backstop in globals.css zeros out all durations
 *   2. Components use `reducedMotionProps()` to get instant variants
 */

import type { Transition, Variant } from "motion/react";

/* ---------------------------------------------------------------------------
 * SPRING PRESETS
 * ------------------------------------------------------------------------- */

/** Fast, slightly under-damped — for direct user responses. */
export const spring = {
  snappy: { type: "spring", stiffness: 400, damping: 30 } as const,
  /** For reveals and secondary motion. */
  gentle: { type: "spring", stiffness: 200, damping: 24 } as const,
  /** Reserved for celebratory moments only. */
  bouncy: { type: "spring", stiffness: 300, damping: 18 } as const,
} satisfies Record<string, Transition>;

/* ---------------------------------------------------------------------------
 * FADE / SLIDE PRESETS
 * ------------------------------------------------------------------------- */

export const ease = {
  /** Same as --ease-out-quint in CSS */
  outQuint: [0.22, 1, 0.36, 1] as [number, number, number, number],
};

export const fade = {
  initial: { opacity: 0 } satisfies Variant,
  animate: { opacity: 1 } satisfies Variant,
  exit: { opacity: 0 } satisfies Variant,
};

export const fadeUp = {
  initial: { opacity: 0, y: 8 } satisfies Variant,
  animate: { opacity: 1, y: 0 } satisfies Variant,
  exit: { opacity: 0, y: -4 } satisfies Variant,
};

/** Directional slide for quiz question progression. */
export const slideForward = {
  initial: { opacity: 0, x: 24 } satisfies Variant,
  animate: { opacity: 1, x: 0 } satisfies Variant,
  exit: { opacity: 0, x: -24 } satisfies Variant,
};

/* ---------------------------------------------------------------------------
 * STAGGER
 * ------------------------------------------------------------------------- */

/** Base stagger delay in seconds between sibling elements. */
export const STAGGER_MS = 60;
export const STAGGER = STAGGER_MS / 1000;

/**
 * Creates a staggerChildren transition with a configurable per-item delay.
 * Use as `transition` on a parent `motion.div` whose children use variants.
 */
export function stagger(delayMs = STAGGER_MS): Transition {
  return {
    staggerChildren: delayMs / 1000,
    delayChildren: 0.04,
  };
}

/** Child variants for staggered list reveals. */
export const staggerChild = {
  hidden: { opacity: 0, y: 6 } satisfies Variant,
  show: { opacity: 1, y: 0 } satisfies Variant,
};

/* ---------------------------------------------------------------------------
 * MICRO-INTERACTIONS
 * ------------------------------------------------------------------------- */

/** Scale-down on press — makes buttons/cards feel physically pressable. */
export const pressScale = {
  whileTap: { scale: 0.98 },
  transition: spring.snappy,
};

/** Subtle icon spring for correct/incorrect reveal. */
export const iconPop = {
  initial: { scale: 0, opacity: 0 } satisfies Variant,
  animate: { scale: 1, opacity: 1 } satisfies Variant,
  transition: spring.bouncy,
};

/** Single gentle shake for incorrect answer icon. */
export const microShake = {
  animate: {
    x: [0, -3, 3, -2, 2, 0],
    transition: { duration: 0.3, ease: "easeInOut" },
  },
};

/* ---------------------------------------------------------------------------
 * GREEN GLOW — one-pulse for correct answers
 * ------------------------------------------------------------------------- */

export const correctGlow = {
  initial: { boxShadow: "0 0 0 0px rgba(47, 143, 107, 0)" },
  animate: {
    boxShadow: [
      "0 0 0 0px rgba(47, 143, 107, 0)",
      "0 0 0 4px rgba(47, 143, 107, 0.15)",
      "0 0 0 0px rgba(47, 143, 107, 0)",
    ],
  },
  transition: { duration: 0.9, ease: "easeOut" },
};

/* ---------------------------------------------------------------------------
 * REDUCED MOTION
 * ------------------------------------------------------------------------- */

/**
 * Checks prefers-reduced-motion at call time.
 * Components should call this on mount or use the CSS backstop.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Returns motion props that disable animation when reduced motion is preferred.
 * Spread onto any motion element: `<motion.div {...reducedMotionTransition()}>`.
 */
export function instantTransition(): Transition {
  return { duration: 0 };
}
