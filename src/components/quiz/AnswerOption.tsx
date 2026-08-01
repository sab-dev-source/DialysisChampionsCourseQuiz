"use client";

import { motion } from "motion/react";
import { spring } from "@/lib/motion-config";
import type { ResponseOutcome } from "@/lib/types";

const LABELS = ["A", "B", "C", "D"] as const;

export function AnswerOption({
  index,
  text,
  selected,
  locked,
  outcome,
  isCorrect,
  onSelect,
}: {
  index: 0 | 1 | 2 | 3;
  text: string;
  selected: boolean;
  locked: boolean;
  outcome: ResponseOutcome | null;
  isCorrect: boolean;
  onSelect: () => void;
}) {
  const label = LABELS[index];

  let containerClass: string;
  let labelClass: string;

  if (locked) {
    if (isCorrect) {
      containerClass = "border-2 border-success/80 bg-success-tint/60 shadow-glow-success text-slate-900 font-medium";
      labelClass = "bg-success text-white font-bold shadow-sm";
    } else if (selected && outcome === "incorrect") {
      containerClass = "border-2 border-error/80 bg-error-tint/60 text-slate-900 font-medium";
      labelClass = "bg-error text-white font-bold shadow-sm";
    } else {
      containerClass = "border border-slate-200/80 bg-slate-50/50 opacity-50";
      labelClass = "bg-slate-200 text-slate-500 font-semibold";
    }
  } else if (selected) {
    containerClass = "border-2 border-primary bg-primary-tint/60 shadow-glow-primary text-slate-900 font-medium";
    labelClass = "bg-primary text-white font-bold shadow-sm";
  } else {
    containerClass = "border border-slate-200/80 bg-white hover:border-primary/40 hover:bg-slate-50/80 shadow-subtle hover:shadow-raised";
    labelClass = "bg-slate-100 text-slate-700 group-hover:bg-primary/10 group-hover:text-primary font-bold";
  }

  return (
    <motion.button
      layout
      whileTap={locked ? undefined : { scale: 0.98 }}
      transition={locked ? undefined : spring.snappy}
      role="radio"
      aria-checked={selected}
      onClick={locked ? undefined : onSelect}
      disabled={locked}
      className={[
        "group relative flex w-full items-center gap-4 rounded-xl p-4 text-left transition-all duration-200 motion-reduce:transform-none",
        containerClass,
        locked ? "cursor-default" : "cursor-pointer",
      ].join(" ")}
    >
      <span
        className={[
          "numeric flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs transition-colors duration-150",
          labelClass,
        ].join(" ")}
        aria-hidden="true"
      >
        {label}
      </span>
      <span className="text-sm leading-relaxed text-ink">{text}</span>
      
      {locked && isCorrect && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={spring.bouncy}
          className="ml-auto text-success motion-reduce:transform-none"
        >
          ✓
        </motion.span>
      )}
      {locked && selected && outcome === "incorrect" && (
        <motion.span
          animate={{ x: [0, -3, 3, -2, 2, 0] }}
          transition={{ duration: 0.3 }}
          className="ml-auto text-error motion-reduce:transform-none"
        >
          ✗
        </motion.span>
      )}
    </motion.button>
  );
}
