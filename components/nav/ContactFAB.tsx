"use client";

import { useEffect, useRef, useState } from "react";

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
      <div ref={ref} className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3">

        {/* ── Expanded options ── */}
        <div
            className={`
          flex flex-col items-end gap-2.5
          transition-all duration-250 ease-out
          ${open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"}
        `}
        >
          {/* Label strip */}
          <p className="text-xs text-white/70 bg-primary/80 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <i className="fa-solid fa-headset mr-1.5" />
            Contact us · {PHONE_DISPLAY}
          </p>

          {OPTIONS.map((opt, i) => (
              <a
                  key={opt.key}
                  href={opt.href}
                  target={opt.key !== "call" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
                  className={`
              flex items-center gap-3 px-4 py-2.5 rounded-full
              text-white text-sm font-medium
              shadow-lg ${opt.bg} ${opt.hoverBg}
              transition-all duration-200
              ${open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}
            `}
              >
                <i className={`${opt.icon} w-5 text-center text-base`} />
                {opt.label}
              </a>
          ))}
        </div>

        {/* ── FAB trigger button ── */}
        <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close contact options" : "Contact us"}
            className={`
          w-14 h-14 rounded-full shadow-xl
          flex items-center justify-center
          transition-all duration-300
          ${open
                ? "bg-primary rotate-45"
                : "bg-warning hover:bg-accent"
            }
        `}
        >
          {open ? (
              <i className="fa-solid fa-xmark text-white text-xl" />
          ) : (
              <i className="fa-solid fa-phone text-white text-xl" />
          )}
        </button>
      </div>
  );
}