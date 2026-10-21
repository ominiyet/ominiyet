"use client";

import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function PlanAdventureCTA() {
  return (
    <section className="relative w-full py-20 sm:py-28 font-sans overflow-hidden">
      {/* Background Image with Dark Navy Moody Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1600&q=80')",
        }}
      />
      {/* Blue-Navy Gradient Overlay matching the reference */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0c1f36]/90 via-[#0e2746]/85 to-[#0c1f36]/90" />

      {/* Content Container with Framer Motion reveal */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
          Start Planning Your Sri Lanka Adventure
        </h2>

        <p className="text-sm sm:text-base text-white/85 max-w-2xl mx-auto mt-4 leading-relaxed font-normal">
          Get a personalised tour proposal within 24 hours — no commitment required. Our island experts are ready to craft your perfect journey.
        </p>

        {/* 2 CTA Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full max-w-md mx-auto sm:max-w-none">
          {/* WhatsApp Button */}
          <motion.a
            href="https://wa.me/94706459413"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-stone-100 text-[#1A1A2E] font-bold text-sm px-6 sm:px-7 py-3.5 rounded-xl shadow-xl hover:shadow-2xl transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-600 shrink-0" />
            <span>WhatsApp Us Now</span>
          </motion.a>

          {/* Send an Enquiry Button */}
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-[#FF6500] hover:border-[#FF6500] text-white border border-white/25 font-bold text-sm px-6 sm:px-7 py-3.5 rounded-xl backdrop-blur-sm transition-all shadow-md cursor-pointer"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>Send an Enquiry</span>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
