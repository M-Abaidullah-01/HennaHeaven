"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), reduceMotion ? 80 : 1150);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  if (!visible) {
    return null;
  }

  return (
    <motion.div
      className="fixed inset-0 z-[90] grid place-items-center bg-[color:var(--primary)] text-[color:var(--cream)]"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="text-center"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full border border-[color:var(--accent)] font-bold">
          HH
        </div>
        <div className="font-display text-4xl font-semibold">Henna Heaven 47</div>
        <div className="mt-2 text-xs font-bold uppercase tracking-[0.26em] text-[color:var(--accent-soft)]">
          By IFRA
        </div>
      </motion.div>
    </motion.div>
  );
}
