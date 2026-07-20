"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { galleryImages } from "@/data/gallery";
import { cx } from "@/lib/utils";

const spanClasses = {
  tall: "md:row-span-2",
  square: "",
  wide: "md:col-span-2",
};

export function PortfolioGallery() {
  const [active, setActive] = useState<(typeof galleryImages)[number] | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[240px] lg:grid-cols-4">
        {galleryImages.map((image, index) => (
          <motion.button
            type="button"
            key={image.src}
            className={cx(
              "group relative overflow-hidden rounded-[18px] border border-white/65 bg-[color:var(--ivory)] text-left shadow-[0_18px_50px_rgba(18,53,44,0.11)]",
              spanClasses[image.span],
            )}
            onClick={() => setActive(image)}
            aria-label={`Open portfolio image ${index + 1}`}
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: Math.min(index * 0.035, 0.24) }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-[1.045]"
            />
            <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/55 to-transparent px-5 pb-5 pt-16 text-sm font-bold text-white transition duration-300 group-hover:translate-y-0">
              View design
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-[rgba(18,53,44,0.86)] p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio image viewer"
            onClick={() => setActive(null)}
          >
            <button
              type="button"
              aria-label="Close image viewer"
              className="absolute right-5 top-5 z-10 grid size-11 place-items-center rounded-full bg-[color:var(--cream)] text-[color:var(--primary)]"
              onClick={() => setActive(null)}
            >
              <X size={20} />
            </button>
            <motion.div
              className="relative h-[82vh] w-full max-w-3xl overflow-hidden rounded-[22px] bg-[color:var(--ivory)] shadow-2xl"
              initial={reduceMotion ? false : { scale: 0.96, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 20 }}
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
