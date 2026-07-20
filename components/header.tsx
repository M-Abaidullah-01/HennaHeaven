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
  const [activeSection, setActiveSection] = useState("#home");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = siteConfig.navigation
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section instanceof Element);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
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
          "sticky top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-[color:var(--border)] bg-[rgba(255,250,240,0.92)] py-2 shadow-[0_12px_36px_rgba(18,53,44,0.08)] backdrop-blur-xl"
            : "border-b border-transparent bg-[rgba(255,250,240,0.08)] py-4 backdrop-blur-[2px]",
        )}
      >
        <div className="container-shell flex items-center justify-between gap-6">
          <a
            href="#home"
            aria-label="Go to home"
            className={cx("transition-transform duration-500", scrolled && "scale-[0.96]")}
          >
            <BrandMark className="hidden sm:inline-flex" />
            <BrandMark compact className="sm:hidden" />
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={activeSection === item.href ? "page" : undefined}
                className={cx(
                  "relative inline-flex min-h-11 items-center text-sm font-bold text-[color:var(--primary)] transition hover:text-[color:var(--accent)]",
                  "after:absolute after:-bottom-2 after:left-0 after:h-px after:bg-[color:var(--accent)] after:transition-all after:duration-300",
                  activeSection === item.href ? "after:w-full" : "after:w-0",
                )}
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
