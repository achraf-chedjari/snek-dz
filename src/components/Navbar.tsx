"use client";

import { useState, useEffect } from "react";
import { useLang } from "@/lib/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

const navKeys = ["nav.home", "nav.menu", "nav.gallery", "nav.delivery", "nav.contact"] as const;
const sectionIds = ["hero", "menu", "gallery", "delivery", "contact"];

export default function Navbar() {
  const { t, dir, toggleLang, lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
      dir={dir}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <button onClick={() => scrollTo("hero")} className="flex items-center gap-2 shrink-0">
          <img
            src="/images/logo.svg"
            alt="SNEK DZ"
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className={`text-lg font-bold tracking-tight ${scrolled ? "text-zinc-900" : "text-white"}`}>
            SNEK DZ
          </span>
        </button>

        <ul className="hidden md:flex items-center gap-6">
          {navKeys.map((key, i) => (
            <li key={key}>
              <button
                onClick={() => scrollTo(sectionIds[i])}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  scrolled ? "text-zinc-700" : "text-white/80 hover:text-white"
                }`}
              >
                {t(key)}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={toggleLang}
              className={`ml-2 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                scrolled
                  ? "border-zinc-300 text-zinc-700 hover:border-primary hover:text-primary"
                  : "border-white/40 text-white/80 hover:border-white hover:text-white"
              }`}
            >
              {lang === "ar" ? "EN" : "عربي"}
            </button>
          </li>
        </ul>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden p-2 ${scrolled ? "text-zinc-900" : "text-white"}`}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-white shadow-lg md:hidden"
            dir={dir}
          >
            <ul className="flex flex-col px-4 py-3 gap-3">
              {navKeys.map((key, i) => (
                <li key={key}>
                  <button
                    onClick={() => scrollTo(sectionIds[i])}
                    className="w-full text-left text-sm font-medium text-zinc-700 py-1 hover:text-primary transition-colors"
                  >
                    {t(key)}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={toggleLang}
                  className="rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 hover:border-primary hover:text-primary transition-colors"
                >
                  {lang === "ar" ? "EN" : "عربي"}
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
