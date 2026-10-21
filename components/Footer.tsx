"use client";

import { Plane } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0f0f1c] text-white font-sans border-t border-white/10">
      {/* Bottom Sub-Footer / Copyright & Social Icons */}
      <div className="py-6 sm:py-7">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-xs text-white/50 text-center sm:text-left">
            &copy; 2026 Ominiyet Private Tours &amp; Vehicle Hire, Sri Lanka. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#FF6500] text-white/70 hover:text-white flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-[#FF6500] hover:scale-105"
            >
              <i className="fa-brands fa-facebook-f text-xs" />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#FF6500] text-white/70 hover:text-white flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-[#FF6500] hover:scale-105"
            >
              <i className="fa-brands fa-instagram text-xs" />
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#FF6500] text-white/70 hover:text-white flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-[#FF6500] hover:scale-105"
            >
              <i className="fa-brands fa-youtube text-xs" />
            </a>

            <a
              href="https://tripadvisor.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TripAdvisor"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#FF6500] text-white/70 hover:text-white flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-[#FF6500] hover:scale-105"
            >
              <Plane className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
