"use client";

import { useEffect, useState } from "react";

export default function TopBar() {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY <= 0);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        // hidden on mobile, shown only on lg+
        <div
            className={`
        hidden lg:block w-full text-white text-xs bg-primary
        transition-all duration-300 ease-in-out overflow-hidden
        ${visible ? "max-h-10" : "max-h-0"}
      `}
        >
            <div className="max-w-[1400px] mx-auto px-6 h-9 flex items-center gap-6 whitespace-nowrap">

                {/* Travel + Leisure */}
                <span className="flex items-center gap-1.5 shrink-0">
          <i className="fa-solid fa-trophy text-accent" />
          <span className="text-accent font-medium">Travel + Leisure</span>
          <span className="text-white/70">50 Best Places 2026 – Sri Lanka</span>
        </span>

                <span className="text-white/20">|</span>

                {/* UNESCO */}
                <span className="flex items-center gap-1.5 shrink-0">
          <i className="fa-solid fa-landmark text-info" />
          <span className="text-info font-medium">8 UNESCO</span>
          <span className="text-white/70">World Heritage Sites</span>
        </span>

                <span className="text-white/20">|</span>

                {/* Flights */}
                <span className="flex items-center gap-1.5 shrink-0">
          <i className="fa-solid fa-plane text-white/70" />
          <span className="text-white/70">
            Flights from{" "}
              <span className="text-accent font-medium">Dubai 4h</span>
              {" · "}
              <span className="text-accent font-medium">Singapore 5.5h</span>
          </span>
        </span>

                <span className="flex-1" />

                {/* WhatsApp */}
                <a
                    href="https://wa.me/94706459413"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-info hover:text-info-hover transition-colors shrink-0"
                >
                    <i className="fa-brands fa-whatsapp text-sm" />
                    WhatsApp
                </a>
            </div>
        </div>
    );
}