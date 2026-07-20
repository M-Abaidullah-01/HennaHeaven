"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motionTimings } from "@/lib/motion";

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
        className="grid w-[min(76vw,330px)] place-items-center"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.62, ease: motionTimings.ease }}
      >
        <Image
          src="/logo-dark.svg"
          width={330}
          height={392}
          alt="Henna Heaven 47 professional henna artist logo"
          priority
          unoptimized
          className="h-auto w-full object-contain"
        />
      </motion.div>
    </motion.div>
  );
}
