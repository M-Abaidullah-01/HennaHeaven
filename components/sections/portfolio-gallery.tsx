"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { galleryImages } from "@/data/gallery";
import { cx } from "@/lib/utils";
import { motionTimings } from "@/lib/motion";

const spanClasses = {
  tall: "sm:row-span-2",
  square: "",
  wide: "sm:col-span-2",
};

export function PortfolioGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const active = activeIndex === null ? null : galleryImages[activeIndex];

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 0);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? current : (current - 1 + galleryImages.length) % galleryImages.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? current : (current + 1) % galleryImages.length,
    );
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (activeIndex === null) {
        return;
      }

      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "Tab") {
        const dialog = document.querySelector('[role="dialog"][aria-label="Portfolio image viewer"]');
        const focusable = Array.from(
          dialog?.querySelectorAll<HTMLElement>("button, [href], [tabindex]:not([tabindex='-1'])") ?? [],
        ).filter((node) => !node.hasAttribute("disabled"));

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeLightbox, showNext, showPrevious]);

  useEffect(() => {
    if (activeIndex !== null) {
      closeButtonRef.current?.focus();
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  return (
    <>
      <div className="grid auto-rows-[170px] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:auto-rows-[210px] lg:grid-cols-4 lg:auto-rows-[220px]">
        {galleryImages.map((image, index) => (
          <motion.button
            type="button"
            key={image.src}
            className={cx(
              "group relative min-h-[280px] overflow-hidden rounded-[16px] border border-white/65 bg-[color:var(--ivory)] text-left shadow-[0_18px_50px_rgba(18,53,44,0.11)] sm:min-h-0",
              spanClasses[image.span],
            )}
            onClick={(event) => {
              lastTriggerRef.current = event.currentTarget;
              setActiveIndex(index);
            }}
            aria-label={`Open portfolio image ${index + 1}`}
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: motionTimings.ease, delay: Math.min(index * 0.035, 0.24) }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-center transition duration-700 group-hover:scale-[1.045]"
            />
            <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/55 to-transparent px-5 pb-5 pt-16 text-sm font-bold text-white transition duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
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
            onClick={closeLightbox}
            onTouchStart={(event) => {
              touchStartRef.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const start = touchStartRef.current;
              const end = event.changedTouches[0]?.clientX ?? null;
              touchStartRef.current = null;
              if (start === null || end === null || Math.abs(start - end) < 50) return;
              if (start > end) showNext();
              else showPrevious();
            }}
          >
            <button
              type="button"
              ref={closeButtonRef}
              aria-label="Close image viewer"
              className="absolute right-5 top-5 z-10 grid size-11 place-items-center rounded-full bg-[color:var(--cream)] text-[color:var(--primary)] shadow-lg transition hover:-translate-y-0.5"
              onClick={closeLightbox}
            >
              <X size={20} />
            </button>
            <button
              type="button"
              aria-label="View previous portfolio image"
              className="absolute left-4 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-[color:var(--cream)] text-[color:var(--primary)] shadow-lg transition hover:-translate-x-0.5"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              aria-label="View next portfolio image"
              className="absolute right-4 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-[color:var(--cream)] text-[color:var(--primary)] shadow-lg transition hover:translate-x-0.5"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
            >
              <ChevronRight size={22} />
            </button>
            <motion.div
              className="relative h-[82vh] w-[min(92vw,820px)] overflow-hidden rounded-[22px] bg-[color:var(--ivory)] shadow-2xl"
              initial={reduceMotion ? false : { scale: 0.96, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 20 }}
              transition={{ duration: 0.34, ease: motionTimings.ease }}
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
              <div className="absolute bottom-4 left-1/2 rounded-full bg-[rgba(18,53,44,0.82)] px-4 py-2 text-xs font-bold tracking-[0.16em] text-[color:var(--cream)] -translate-x-1/2">
                {activeIndex === null ? 0 : activeIndex + 1} / {galleryImages.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
