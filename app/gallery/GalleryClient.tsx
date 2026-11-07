"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Loader2,
  Camera,
  Compass,
} from "lucide-react";
import {
  fetchPaginatedGallery,
  GalleryImageItem,
} from "@/lib/galleryData";

export default function GalleryClient() {
  const [photos, setPhotos] = useState<GalleryImageItem[]>([]);
  const [page, setPage] = useState<number>(0);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [loadingInitial, setLoadingInitial] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const observerTarget = useRef<HTMLDivElement | null>(null);

  // Initial load
  useEffect(() => {
    let isMounted = true;
    async function loadInitial() {
      setLoadingInitial(true);
      const res = await fetchPaginatedGallery(0, 20);
      if (isMounted) {
        setPhotos(res.items);
        setHasMore(res.hasMore);
        setPage(0);
        setLoadingInitial(false);
      }
    }
    loadInitial();
    return () => {
      isMounted = false;
    };
  }, []);

  // Load next page on scroll
  const loadMorePhotos = useCallback(async () => {
    if (loadingMore || !hasMore || loadingInitial) return;

    setLoadingMore(true);
    const nextPage = page + 1;
    const res = await fetchPaginatedGallery(nextPage, 20);

    setPhotos((prev) => {
      // Avoid duplicate images
      const existingIds = new Set(prev.map((p) => p.id));
      const newItems = res.items.filter((item) => !existingIds.has(item.id));
      return [...prev, ...newItems];
    });

    setHasMore(res.hasMore);
    setPage(nextPage);
    setLoadingMore(false);
  }, [loadingMore, hasMore, loadingInitial, page]);

  // Infinite Scroll IntersectionObserver
  useEffect(() => {
    const sentinel = observerTarget.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingMore && !loadingInitial) {
          loadMorePhotos();
        }
      },
      {
        root: null,
        rootMargin: "350px", // Trigger slightly before reaching the bottom
        threshold: 0.1,
      }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMorePhotos, hasMore, loadingMore, loadingInitial]);

  // Lightbox keyboard controls
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev !== null ? (prev > 0 ? prev - 1 : photos.length - 1) : null
        );
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev !== null ? (prev < photos.length - 1 ? prev + 1 : 0) : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, photos.length]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans pt-24 sm:pt-28 pb-20">
      {/* ── Page Header Strip ── */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 text-center mb-8 sm:mb-12"
      >
        <span className="text-[11px] font-bold text-[#FF6500] uppercase tracking-[0.25em] inline-flex items-center gap-1.5 mb-2.5">
          <Camera className="w-3.5 h-3.5" />
          Visual Island Sanctuary
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A1A2E] tracking-tight mb-3">
          Ominiyet Gallery
        </h1>
        <p className="text-xs sm:text-sm text-[#5C6B7A] max-w-xl mx-auto leading-relaxed">
          High-resolution perspectives capturing coastal tides, misty highlands, island sanctuaries, and timeless Sri Lankan wonders.
        </p>
      </motion.div>

      {/* ── Masonry Grid Collage (Matches Provided Photo Grid) ── */}
      <main className="max-w-[1400px] mx-auto px-2 sm:px-6 lg:px-8">
        {loadingInitial ? (
          <div className="py-24 text-center">
            <Loader2 className="w-8 h-8 text-[#1A7A6E] animate-spin mx-auto mb-3" />
            <p className="text-xs font-medium text-stone-500">Curating gallery perspectives...</p>
          </div>
        ) : photos.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#D4DDE5] p-8 max-w-md mx-auto shadow-sm">
            <Compass className="w-10 h-10 text-[#FF6500] mx-auto mb-3" />
            <h3 className="text-base font-bold text-[#1A1A2E] mb-1">No photos currently listed</h3>
            <p className="text-xs text-[#5C6B7A]">
              New visual moments are currently being curated. Please check back soon.
            </p>
          </div>
        ) : (
          <>
            {/* CSS Columns Masonry: 2 columns on mobile, scaling up to 5 on wide screens */}
            <div className="columns-2 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-2 sm:gap-3.5">
              {photos.map((photo, idx) => (
                <motion.div
                  key={photo.id || idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: (idx % 8) * 0.04 }}
                  onClick={() => setSelectedIndex(idx)}
                  className="break-inside-avoid mb-2 sm:mb-3.5 group relative rounded-lg sm:rounded-2xl overflow-hidden cursor-pointer bg-stone-900 shadow-xs hover:shadow-xl transition-all duration-300"
                >
                  {/* Photo with natural aspect ratio */}
                  <img
                    src={photo.imageUrl}
                    alt={photo.title || "Sri Lanka sanctuary gallery photo"}
                    loading="lazy"
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 block"
                  />

                  {/* Elegant hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-2 sm:p-4">
                    {photo.category ? (
                      <div className="self-start">
                        <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-semibold bg-white/20 backdrop-blur-md text-white border border-white/30 shadow-xs">
                          {photo.category}
                        </span>
                      </div>
                    ) : (
                      <div />
                    )}

                    <div className="flex items-end justify-between gap-1.5 sm:gap-2">
                      {photo.title && (
                        <h4 className="text-[10px] sm:text-xs font-bold text-white line-clamp-2 leading-tight drop-shadow-xs">
                          {photo.title}
                        </h4>
                      )}
                      <span className="p-1 sm:p-1.5 rounded-full bg-white/25 backdrop-blur-md text-white shrink-0">
                        <Maximize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* ── Scroll-down Sentinel & Loader ── */}
            <div ref={observerTarget} className="py-10 text-center flex flex-col items-center justify-center">
              {loadingMore && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200/80 shadow-xs text-xs font-medium text-stone-600">
                  <Loader2 className="w-4 h-4 text-[#1A7A6E] animate-spin" />
                  Loading more moments...
                </div>
              )}

              {!hasMore && photos.length > 0 && (
                <div className="text-[11px] font-medium text-stone-400 tracking-wide pt-4">
                  ✦ You have reached the end of the collection ✦
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {/* ── Immersive Fullscreen Lightbox with Controls ── */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          >
            {/* Top Close Button */}
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Previous Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((prev) =>
                  prev !== null ? (prev > 0 ? prev - 1 : photos.length - 1) : null
                );
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((prev) =>
                  prev !== null ? (prev < photos.length - 1 ? prev + 1 : 0) : null
                );
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Modal Image Box */}
            <motion.div
              key={activePhoto.id || selectedIndex}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl max-h-[85vh] flex flex-col items-center justify-center"
            >
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title || "Full size photo"}
                className="max-w-full max-h-[75vh] object-contain rounded-xl sm:rounded-2xl shadow-2xl"
              />

              {/* Caption Strip */}
              <div className="mt-3 text-center text-white px-4">
                {activePhoto.title && (
                  <p className="text-sm sm:text-base font-bold drop-shadow-sm">
                    {activePhoto.title}
                  </p>
                )}
                <div className="flex items-center justify-center gap-3 text-xs text-white/70 mt-1">
                  {activePhoto.category && (
                    <span className="px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-xs text-[10px] font-semibold text-white">
                      {activePhoto.category}
                    </span>
                  )}
                  <span>
                    {selectedIndex + 1} of {photos.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
