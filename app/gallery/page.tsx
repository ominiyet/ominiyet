"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Play, Sparkles, X, ChevronLeft, ChevronRight } from "lucide-react";

const GALLERY_ITEMS = [
  {
    type: "photo",
    title: "Barefoot Sunset at Unawatuna Bay",
    category: "Coastline",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
  },
  {
    type: "photo",
    title: "Sigiriya 5th-Century Sky Citadel",
    category: "Heritage",
    url: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=85",
  },
  {
    type: "photo",
    title: "Sri Lankan Wild Leopard at Yala",
    category: "Wildlife",
    url: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200&q=85",
  },
  {
    type: "photo",
    title: "Ominiyet Villa Oceanfront Sunset Terrace",
    category: "Villa Life",
    url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=85",
  },
  {
    type: "photo",
    title: "Nine Arches Bridge Morning Mist",
    category: "Highlands",
    url: "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=1200&q=85",
  },
  {
    type: "photo",
    title: "Dutch Ramparts & Lighthouse, Galle Fort",
    category: "Colonial Heritage",
    url: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1200&q=85",
  },
  {
    type: "photo",
    title: "Tea Country Valleys, Nuwara Eliya",
    category: "Highlands",
    url: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=85",
  },
  {
    type: "photo",
    title: "Tropical Pool & Frangipani Garden",
    category: "Villa Life",
    url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=85",
  },
];

export default function GalleryPage() {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-gray-900 font-sans pt-24 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center"
      >
        <span className="text-[11px] font-bold text-[#FF6500] uppercase tracking-[0.2em] inline-block mb-2">
          Visual Journey
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A1A2E] tracking-tight mb-4">
          Ominiyet Villa & Sri Lanka Gallery
        </h1>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-600 leading-relaxed">
          High-resolution moments captured across pristine shores, misty highland mountains, and private villa sanctuaries.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {GALLERY_ITEMS.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedPhoto(item.url)}
            className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
              style={{ backgroundImage: `url(${item.url})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
            <div className="absolute top-3 left-3">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 backdrop-blur-md text-white">
                {item.category}
              </span>
            </div>
            <div className="absolute bottom-3 inset-x-3 text-white">
              <h4 className="text-xs sm:text-sm font-bold leading-snug">
                {item.title}
              </h4>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal with Framer Motion AnimatePresence */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </motion.button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedPhoto}
              alt="Expanded gallery photo"
              className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
