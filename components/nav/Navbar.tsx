"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Destinations", href: "/destinations" },
  { label: "Trending",     href: "/trending" },
  { label: "Activities",   href: "/activities" },
  { label: "Packages",     href: "/packages" },
  { label: "Vehicles",     href: "/vehicles" },
  { label: "About",        href: "/about" },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // After scroll: solid dark bg with shadow
  // Before scroll: semi-transparent white (alpha 0.3) — slider bleeds through
  const navBg = scrolled
    ? "bg-primary shadow-[0_2px_20px_rgba(0,0,0,0.45)]"
    : "";

  // Text: white at top (readable over slider), white after scroll too
  const linkColor  = "text-white/85 hover:text-white";
  const logoColor  = "text-white";
  const subColor   = "text-white/50";
  const burgerColor = "bg-white";

  return (
      <nav
          className={`w-full transition-all duration-300 ease-in-out ${navBg}`}
          style={
            !scrolled
              ? { background: "rgba(255,255,255,0.3)", backdropFilter: "blur(2px)" }
              : {}
          }
      >
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 h-[64px] flex items-center justify-between gap-4">

          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className={`font-bold text-xl tracking-wide leading-none transition-colors duration-300 ${logoColor}`}>
              OMINIYET<span className="text-accent">.</span>
            </span>
            <span className={`text-[10px] font-light tracking-[0.2em] uppercase hidden sm:inline transition-colors duration-300 ${subColor}`}>
              Sri Lanka
            </span>
          </Link>

          {/* ── Desktop nav links ── */}
          <ul className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                      href={link.href}
                      className={`px-3 py-1.5 text-sm rounded transition-colors duration-200 ${linkColor}`}
                  >
                    {link.label}
                  </Link>
                </li>
            ))}
          </ul>

          {/* ── Desktop right: CTA ── */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
                href="/book"
                className="px-5 py-2 rounded-sm bg-warning hover:bg-accent text-white text-sm font-semibold transition-colors duration-150"
            >
              <i className="fa-solid fa-calendar-check mr-2" />
              Book Now
            </Link>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-[5px] rounded focus:outline-none"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <span className={`block h-[2px] w-5 transition-all duration-200 ${burgerColor} ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block h-[2px] w-5 transition-all duration-200 ${burgerColor} ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block h-[2px] w-5 transition-all duration-200 ${burgerColor} ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>

        {/* ── Mobile dropdown ── */}
        <div
            className={`
          lg:hidden bg-primary overflow-hidden
          transition-all duration-300 ease-in-out
          ${mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}
        `}
        >
          <ul className="px-4 pt-2 pb-1 flex flex-col">
            {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-2 py-3.5 text-white/80 hover:text-white text-sm border-b border-white/5 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
            ))}
          </ul>

          <div className="px-4 pb-6 pt-4">
            <Link
                href="/book"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 py-3 rounded-sm bg-warning hover:bg-accent text-white text-sm font-semibold transition-colors"
            >
              <i className="fa-solid fa-calendar-check" />
              Book Now
            </Link>
          </div>
        </div>
      </nav>
  );
}
