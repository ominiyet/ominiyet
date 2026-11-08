"use client";

import Link from "next/link";
import { Plane, Compass, ShieldCheck, Phone, MapPin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0f0f1c] text-white font-sans border-t border-white/10">
      {/* Top Footer Navigation Columns */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-white tracking-tight">
                Ominiyet <span className="text-[#FF6500]">Tours</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Sri Lanka&apos;s premier private chauffeur and tailor-made island tour service. Experience ancient citadels,
              tea country trains, and wildlife safaris with trusted English-speaking local guide Soneth.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Licensed • Transparent Rates • Insured</span>
            </div>
          </div>

          {/* Quick Tour Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Tours &amp; Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/packages" className="hover:text-[#FF6500] transition-colors">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link href="/airport-transfers" className="hover:text-[#FF6500] transition-colors">
                  Colombo Airport Transfers (CMB)
                </Link>
              </li>
              <li>
                <Link href="/private-chauffeur" className="hover:text-[#FF6500] transition-colors">
                  Private Driver Hire
                </Link>
              </li>
              <li>
                <Link href="/vehicles" className="hover:text-[#FF6500] transition-colors">
                  Chauffeur Fleet
                </Link>
              </li>
              <li>
                <Link href="/activities" className="hover:text-[#FF6500] transition-colors">
                  Day Excursions &amp; Safaris
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-[#FF6500] transition-colors">
                  Guest Reviews (4.7★)
                </Link>
              </li>
            </ul>
          </div>

          {/* Travel Guides & Advice */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Guides &amp; Advice</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/blog" className="hover:text-[#FF6500] transition-colors font-medium text-white/90">
                  Sri Lanka Travel Blog
                </Link>
              </li>
              <li>
                <Link href="/sri-lanka-travel-guide" className="hover:text-[#FF6500] transition-colors">
                  Essential Travel Guide
                </Link>
              </li>
              <li>
                <Link href="/blog/best-way-to-travel-sri-lanka" className="hover:text-[#FF6500] transition-colors">
                  Transport Guide: Driver vs Train
                </Link>
              </li>
              <li>
                <Link href="/blog/7-day-sri-lanka-itinerary-private-chauffeur" className="hover:text-[#FF6500] transition-colors">
                  7-Day Island Itinerary
                </Link>
              </li>
              <li>
                <Link href="/blog/how-much-does-private-driver-cost-sri-lanka" className="hover:text-[#FF6500] transition-colors">
                  Private Driver Cost Breakdown
                </Link>
              </li>
              <li>
                <Link href="/blog/best-time-to-visit-sri-lanka-guide" className="hover:text-[#FF6500] transition-colors">
                  Best Time to Visit (Monsoons)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Connect with Soneth</h4>
            <div className="space-y-2.5 text-sm text-gray-400">
              <a
                href="https://wa.me/94706459413"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#25D366] transition-colors"
              >
                <i className="fa-brands fa-whatsapp text-lg text-[#25D366]" />
                <span>+94 70 645 9413</span>
              </a>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF6500]" />
                <span>hello@ominiyet.lk</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF6500] shrink-0 mt-0.5" />
                <span>Yaddehimulla Road, Unawatuna, Southern Province, Sri Lanka</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sub-Footer / Copyright & Social Icons */}
      <div className="py-6 sm:py-7">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-xs text-white/50 text-center sm:text-left">
            &copy; 2026 Ominiyet Tours &amp; Private Chauffeur Services, Sri Lanka. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.facebook.com/ominiyettours"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#FF6500] text-white/70 hover:text-white flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-[#FF6500] hover:scale-105"
            >
              <i className="fa-brands fa-facebook-f text-xs" />
            </a>

            <a
              href="https://www.instagram.com/ominiyettours"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#FF6500] text-white/70 hover:text-white flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-[#FF6500] hover:scale-105"
            >
              <i className="fa-brands fa-instagram text-xs" />
            </a>

            <a
              href="https://www.youtube.com/@ominiyettours"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#FF6500] text-white/70 hover:text-white flex items-center justify-center transition-all duration-200 border border-white/10 hover:border-[#FF6500] hover:scale-105"
            >
              <i className="fa-brands fa-youtube text-xs" />
            </a>

            <a
              href="https://www.tripadvisor.com/Attraction_Review-Ominiyet_Tours_Sri_Lanka.html"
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
