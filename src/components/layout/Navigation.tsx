"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const SOCIALS = [
  {
    label: "Facebook",
    icon: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />,
  },
  {
    label: "Instagram",
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  {
    label: "X",
    icon: (
      <path d="M4 4l16 16M4 20L20 4" />
    ),
  },
];

export function Navigation() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
      aria-label="Site header"
    >
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="pointer-events-auto fixed inset-0 z-0 flex flex-col justify-center bg-charcoal px-8 pt-20 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p className="font-sans text-gold text-[10px] uppercase mb-8" style={{ letterSpacing: "0.28em" }}>
              Max · Navigation
            </p>
            <div className="flex flex-col gap-3">
              {NAV_ITEMS.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActive(item.label);
                    setMenuOpen(false);
                  }}
                  className="font-serif text-white text-4xl"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.3 }}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="glass-white inline-flex items-center gap-3 self-start mt-10 pl-5 pr-2 py-2 rounded-full text-[12px] font-sans font-semibold text-charcoal"
            >
              Consultation
              <span className="w-8 h-8 rounded-full flex items-center justify-center bg-charcoal text-white text-sm">↗</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 flex items-center justify-between px-5 md:px-8 pt-5 md:pt-6">

        {/* ── Left: Logo mark ── */}
        <Link
          href="/"
          aria-label="Max"
          className="pointer-events-auto flex-shrink-0 z-10 group"
        >
          <div
            className="glass-dark w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105"
          >
            <svg width="18" height="16" viewBox="0 0 18 16" fill="none">
              <path
                d="M1 15V1L9 10L17 1V15"
                stroke="rgba(255,255,255,0.9)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </Link>

        {/* ── Centre: glass pill nav — truly centred ── */}
        <div
          className="glass-dark pointer-events-auto absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-0.5 p-1.5 rounded-full"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setActive(item.label)}
              className="relative px-4 py-[7px] rounded-full text-[12px] font-sans font-medium cursor-pointer transition-colors duration-200 whitespace-nowrap"
              style={{
                color: active === item.label ? "#111110" : "rgba(255,255,255,0.75)",
                letterSpacing: "0.025em",
              }}
            >
              {/* Sliding white active indicator */}
              {active === item.label && (
                <motion.span
                  layoutId="active-nav"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "rgba(255,255,255,0.96)",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,1)",
                  }}
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          ))}
        </div>

        {/* ── Right: socials + CTA ── */}
        <div className="pointer-events-auto flex items-center gap-2.5 z-10">

          {/* Social icon circles */}
          <div className="hidden md:flex items-center gap-2">
            {SOCIALS.map(({ label, icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="glass-dark w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(255,255,255,0.80)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icon}
                </svg>
              </a>
            ))}
          </div>

          {/* Consultation CTA */}
          <motion.a
            href="#contact"
            className="glass-white hidden md:flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full text-[12px] font-sans font-semibold text-charcoal"
            style={{ letterSpacing: "0.03em" }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            Consultation
            {/* Arrow badge */}
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[13px] font-bold flex-shrink-0"
              style={{
                background: "#111110",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)",
              }}
            >
              ↗
            </span>
          </motion.a>

          <button
            type="button"
            className="glass-dark pointer-events-auto flex md:hidden w-10 h-10 items-center justify-center rounded-xl text-white"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>

        </div>
      </div>
    </nav>
  );
}
