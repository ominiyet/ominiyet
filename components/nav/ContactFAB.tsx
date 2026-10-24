"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PHONE = "+94706459413";
const PHONE_DISPLAY = "+94 70 645 9413";

interface ContactOption {
  key: string;
  label: string;
  href: string;
  icon: string;
  bg: string;
  hoverBg: string;
}

const OPTIONS: ContactOption[] = [
  {
    key: "telegram",
    label: "Telegram",
    href: `https://t.me/${PHONE}`,
    bg: "bg-[#229ED9]",
    hoverBg: "hover:bg-[#1a8fc4]",
    icon: "fa-brands fa-telegram",
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    href: `https://wa.me/${PHONE}`,
    bg: "bg-[#25D366]",
    hoverBg: "hover:bg-[#1db954]",
    icon: "fa-brands fa-whatsapp",
  },
  {
    key: "call",
    label: "Call",
    href: `tel:${PHONE}`,
    bg: "bg-primary",
    hoverBg: "hover:bg-primary/80",
    icon: "fa-solid fa-phone",
  },
];

export default function ContactFAB() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div
      ref={ref}
      className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3"
    >
      {/* ── Expanded options with AnimatePresence ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 15 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="flex flex-col items-end gap-2.5"
          >
            {/* Label strip */}
            <p className="text-xs text-white/90 bg-primary/90 shadow-md backdrop-blur-sm px-3 py-1 rounded-full">
              <i className="fa-solid fa-headset mr-1.5" />
              Contact us · {PHONE_DISPLAY}
            </p>

            {OPTIONS.map((opt, i) => (
              <motion.a
                key={opt.key}
                href={opt.href}
                target={opt.key !== "call" ? "_blank" : undefined}
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{
                  duration: 0.2,
                  delay: (OPTIONS.length - 1 - i) * 0.05,
                }}
                whileHover={{ scale: 1.06, x: -4 }}
                whileTap={{ scale: 0.95 }}
                className={`
                  flex items-center gap-3 px-4 py-2.5 rounded-full
                  text-white text-sm font-semibold
                  shadow-xl ${opt.bg} ${opt.hoverBg}
                  transition-colors cursor-pointer
                `}
                style={{ borderRadius: "50px" }}
              >
                <i className={`${opt.icon} w-5 text-center text-base`} />
                {opt.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FAB trigger button with Sonar Wave ── */}
      <div className="relative flex items-center justify-center">
        {/* Sonar wave ripples (active when FAB is closed) */}
        {!open && (
          <>
            {[0, 1, 2].map((i) => (
              <motion.span
                key={`sonar-wave-fill-${i}`}
                className="absolute inset-0 rounded-full bg-[#25D366] pointer-events-none"
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{
                  scale: [1, 1.8, 2.4],
                  opacity: [0.65, 0.2, 0],
                }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: i * 0.8,
                }}
              />
            ))}
            {[0, 1].map((i) => (
              <motion.span
                key={`sonar-wave-ring-${i}`}
                className="absolute inset-0 rounded-full border-2 border-[#25D366] pointer-events-none"
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{
                  scale: [1, 1.65, 2.2],
                  opacity: [0.8, 0.25, 0],
                }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: i * 1.2 + 0.4,
                }}
              />
            ))}
          </>
        )}

        <motion.button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close contact options" : "Contact us on WhatsApp"}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className={`
            relative z-10 w-14 h-14 rounded-full shadow-2xl
            flex items-center justify-center cursor-pointer
            transition-colors duration-300
            ${open ? "bg-primary" : "bg-[#25D366] hover:bg-[#20ba59] shadow-lg shadow-[#25D366]/30"}
          `}
        >
          <motion.div
            animate={{
              rotate: open ? 135 : [0, -14, 14, -10, 10, -5, 5, 0],
            }}
            transition={
              open
                ? { duration: 0.25, ease: "easeOut" }
                : {
                    rotate: {
                      repeat: Infinity,
                      repeatDelay: 3.5,
                      duration: 1.2,
                      ease: "easeInOut",
                    },
                  }
            }
          >
            {open ? (
              <i className="fa-solid fa-plus text-white text-xl" />
            ) : (
              <i className="fa-brands fa-whatsapp text-white text-2xl" />
            )}
          </motion.div>
        </motion.button>
      </div>
    </div>
  );
}