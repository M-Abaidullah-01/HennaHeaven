"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { motionTimings } from "@/lib/motion";

export function ImageReveal({
  children,
  className,
  delay = 0,
  float = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  float?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, clipPath: "inset(10% 10% 10% 10%)", y: 18 }}
      animate={
        reduceMotion
          ? undefined
          : {
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              y: float ? [0, -8, 0] : 0,
            }
      }
      transition={
        reduceMotion
          ? undefined
          : {
              opacity: { duration: motionTimings.duration, delay },
              clipPath: { duration: 0.9, ease: motionTimings.ease, delay },
              y: float
                ? { duration: 7, repeat: Infinity, ease: "easeInOut", delay: delay + 0.8 }
                : { duration: motionTimings.duration, ease: motionTimings.ease, delay },
            }
      }
    >
      {children}
    </motion.div>
  );
}

export function SoftFloat({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
      transition={reduceMotion ? undefined : { duration: 6.5, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}
