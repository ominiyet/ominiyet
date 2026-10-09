"use client";

import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  Plane,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#131324] text-white font-sans border-t border-white/10">
      {/* Main Footer Links */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Brand & Contact Info (4 cols) */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-4">
              <span className="text-xl sm:text-2xl font-black tracking-wider text-white">
                OMINIYET<span className="text-[#FF6500]">.</span>
              </span>
            </Link>

            <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed max-w-sm mb-6">
              Sri Lanka&apos;s most trusted private tour operator and chauffeur vehicle service. Crafting unforgettable island journeys since 2014, serving travellers from over 40 countries.
            </p>

            <div className="flex flex-col gap-2.5 text-xs text-white/75">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF6500] shrink-0 mt-0.5" />
                <span>No. 12, Marine Drive, Colombo 03, Sri Lanka</span>
              </p>

              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF6500] shrink-0" />
                <a
                  href="tel:+94706459413"
                  className="hover:text-[#FF6500] transition-colors"
                >
                  +94 70 645 9413
                </a>
              </p>

              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF6500] shrink-0" />
                <a
                  href="mailto:hello@ominiyet.lk"
                  className="text-[#FF6500] hover:underline font-medium"
                >
                  hello@ominiyet.lk
                </a>
              </p>

              <p className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#FF6500] shrink-0" />
                <a
                  href="https://wa.me/94706459413"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF6500] transition-colors"
                >
                  WhatsApp: +94 70 645 9413
                </a>
              </p>
            </div>
          </div>

          {/* Col 2: Tour Packages (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider mb-4">
              Tour Packages
            </h4>
            <ul className="flex flex-col gap-2 text-xs sm:text-[13px] text-white/70">
              <li>
                <Link href="/packages/cultural-triangle" className="hover:text-[#FF6500] transition-colors">
                  Cultural Triangle
                </Link>
              </li>
              <li>
                <Link href="/packages/southern-coast" className="hover:text-[#FF6500] transition-colors">
                  Southern Coast
                </Link>
              </li>
              <li>
                <Link href="/packages/grand-tour" className="hover:text-[#FF6500] transition-colors">
                  Grand Tour (10D)
                </Link>
              </li>
              <li>
                <Link href="/packages/honeymoon" className="hover:text-[#FF6500] transition-colors">
                  Honeymoon
                </Link>
              </li>
              <li>
                <Link href="/packages/wildlife-safari" className="hover:text-[#FF6500] transition-colors">
                  Wildlife Safari
                </Link>
              </li>
              <li>
                <Link href="/packages/jaffna-north" className="hover:text-[#FF6500] transition-colors">
                  Jaffna North 2026
                </Link>
              </li>
              <li>
                <Link href="/packages/day-excursions" className="hover:text-[#FF6500] transition-colors">
                  Day Excursions
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Our Fleet (2.5 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider mb-4">
              Our Fleet
            </h4>
            <ul className="flex flex-col gap-2 text-xs sm:text-[13px] text-white/70">
              <li>
                <Link href="/vehicles/sedan" className="hover:text-[#FF6500] transition-colors">
                  Toyota Prius Sedan
                </Link>
              </li>
              <li>
                <Link href="/vehicles/suv" className="hover:text-[#FF6500] transition-colors">
                  Honda Vezel SUV
                </Link>
              </li>
              <li>
                <Link href="/vehicles/van" className="hover:text-[#FF6500] transition-colors">
                  Toyota HiAce Van
                </Link>
              </li>
              <li>
                <Link href="/vehicles/executive" className="hover:text-[#FF6500] transition-colors">
                  Luxury Executive
                </Link>
              </li>
              <li>
                <Link href="/vehicles/airport" className="hover:text-[#FF6500] transition-colors">
                  Airport Transfers
                </Link>
              </li>
              <li>
                <Link href="/vehicles/corporate" className="hover:text-[#FF6500] transition-colors">
                  Corporate Hire
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Company (2.5 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="flex flex-col gap-2 text-xs sm:text-[13px] text-white/70">
              <li>
                <Link href="/about" className="hover:text-[#FF6500] transition-colors">
                  About Ominiyet
                </Link>
              </li>
              <li>
                <Link href="/why-us" className="hover:text-[#FF6500] transition-colors">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-[#FF6500] transition-colors">
                  Guest Reviews
                </Link>
              </li>
              <li>
                <Link href="/festivals" className="hover:text-[#FF6500] transition-colors">
                  Festival Calendar
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#FF6500] transition-colors">
                  Travel Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FF6500] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#FF6500] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Sub-Footer / Copyright & Social Icons */}
      <div className="border-t border-white/10 py-6 sm:py-7 bg-[#0f0f1c]">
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
