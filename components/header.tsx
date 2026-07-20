"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { BrandMark } from "@/components/ui/brand-mark";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";
import { cx } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="relative z-50 bg-[color:var(--primary)] py-2 text-center text-xs font-semibold tracking-wide text-[color:var(--cream)]">
        Professional henna services available in Pakistan and UAE
      </div>
      <header
        className={cx(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-[color:var(--border)] bg-[rgba(255,250,240,0.9)] py-3 shadow-sm backdrop-blur-xl"
            : "bg-transparent py-5",
        )}
      >
        <div className="container-shell flex items-center justify-between gap-6">
          <a href="#home" aria-label="Go to home">
            <BrandMark className="hidden sm:inline-flex" />
            <BrandMark compact className="sm:hidden" />
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-bold text-[color:var(--primary)] transition hover:text-[color:var(--accent)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <WhatsAppLink label="Book on WhatsApp" />
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-[color:var(--border)] bg-[color:var(--cream)] text-[color:var(--primary)] lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-[color:var(--primary)] px-6 pt-28 text-[color:var(--cream)] lg:hidden"
            initial={reduceMotion ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="mx-auto flex max-w-sm flex-col gap-2" aria-label="Mobile navigation">
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-white/10 py-5 font-display text-4xl font-semibold"
                >
                  {item.label}
                </a>
              ))}
              <WhatsAppLink
                label="Reserve Your Date"
                className="mt-7 bg-[color:var(--cream)] text-[color:var(--primary)]"
              />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
