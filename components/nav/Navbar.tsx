"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Tour Packages", href: "/packages" },
  { label: "Rooms",         href: "/rooms" },
  { label: "Vehicles",      href: "/vehicles" },
  { label: "Activities",    href: "/activities" },
  { label: "for Kids",      href: "/for-kids" },
  { label: "Events",        href: "/events" },
  { label: "Products",      href: "/products" },
  { label: "Gallery",       href: "/gallery" },
  { label: "Blog",          href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";

  // Solid dark on sub-pages or after scroll
  const navBg = !isHome || scrolled
    ? "bg-[#1A1A2E]/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.45)]"
    : "";

  return (
    <motion.nav
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`w-full transition-colors duration-300 ease-in-out ${navBg}`}
      style={
        isHome && !scrolled
          ? { background: "rgba(255,255,255,0.3)", backdropFilter: "blur(2px)" }
          : {}
      }
    >
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 h-[64px] flex items-center justify-between gap-4">
        {/* ── Logo ── */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          <Link
            href="/"
            className="flex items-center shrink-0"
            aria-label="Ominiyet - Return to home"
          >
            <Image
              src="/logo.png"
              alt="Ominiyet Logo"
              width={48}
              height={48}
              className="h-11 w-11 sm:h-12 sm:w-12 rounded-full object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]"
              priority
            />
          </Link>
        </motion.div>

        {/* ── Desktop nav links with Framer Motion sliding pill ── */}
        <ul
          className="hidden lg:flex items-center gap-1 xl:gap-2"
          onMouseLeave={() => setHoveredLink(null)}
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));

            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  onMouseEnter={() => setHoveredLink(link.href)}
                  className={`relative px-3.5 py-1.5 text-xs xl:text-[13px] font-semibold whitespace-nowrap block transition-colors duration-200 z-10 ${
                    isActive ? "text-white" : "text-white/80 hover:text-white"
                  }`}
                >
                  {/* Active Selected Pill with 50% border radius capsule */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-white/20 border border-white/35 shadow-lg backdrop-blur-md -z-10"
                      style={{ borderRadius: "50px" }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  {/* Subtle Hover Pill if not active */}
                  {!isActive && hoveredLink === link.href && (
                    <motion.div
                      layoutId="hoverNavPill"
                      className="absolute inset-0 bg-white/10 -z-10"
                      style={{ borderRadius: "50px" }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 35,
                      }}
                    />
                  )}

                  <span className="relative z-10">{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>



        {/* ── Mobile hamburger ── */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-[5px] rounded focus:outline-none"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={`block h-[2px] w-5 bg-white transition-all duration-200 ${
              mobileOpen ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-5 bg-white transition-all duration-200 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-5 bg-white transition-all duration-200 ${
              mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>
      </div>

      {/* ── Mobile dropdown with AnimatePresence ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#1A1A2E]/98 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <ul className="px-4 pt-3 pb-2 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));

                return (
                  <li key={link.href} className="relative">
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`relative block px-4 py-3 text-sm font-semibold transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeMobileNavPill"
                          className="absolute inset-0 bg-white/20 border border-white/30 -z-10"
                          style={{ borderRadius: "50px" }}
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 28,
                          }}
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>


          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
