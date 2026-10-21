"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  MapPin,
} from "lucide-react";
import {
  ProductItem,
  ProductCategoryItem,
  fetchActiveProductCategories,
  fetchActiveProducts,
  DEFAULT_PRODUCT_CATEGORIES,
  DEFAULT_PRODUCTS,
} from "@/lib/productData";

export default function ProductsPage() {
  const [categories, setCategories] = useState<ProductCategoryItem[]>(DEFAULT_PRODUCT_CATEGORIES);
  const [products, setProducts] = useState<ProductItem[]>(DEFAULT_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollTabs = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [cats, prods] = await Promise.all([
          fetchActiveProductCategories(),
          fetchActiveProducts(),
        ]);
        if (cats && cats.length > 0) {
          setCategories(cats);
        }
        if (prods && prods.length > 0) {
          setProducts(prods);
        }
      } catch {
        // Fallback already pre-set
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredProducts = products.filter((prod) => {
    return selectedCategory === "all" || prod.categorySlug.toLowerCase() === selectedCategory.toLowerCase();
  });

  const categoryPills = [
    { id: "all", label: "All Products", icon: "" },
    ...categories.map((c) => ({
      id: c.slug,
      label: c.name,
      icon: c.icon || "",
    })),
  ];

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-gray-900 font-sans pt-24 pb-24">
      {/* ── Page Header / Hero ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10 text-center"
      >
        <span className="text-[11px] font-bold text-[#FF6500] uppercase tracking-[0.2em] inline-block mb-2">
          Authentic Island Treasures
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A1A2E] tracking-tight mb-4">
          Curated Ceylon Artisan Products
        </h1>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-600 leading-relaxed">
          Take home the true aroma and heritage of Sri Lanka. Sourced directly from local smallholder cooperatives, ethical tea estates, and certified artisan workshops.
        </p>
      </motion.div>

      {/* ── Category Pill Filter Navigation (Matching Activities Page) ── */}
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 relative z-20 mb-8 sm:mb-10">
        <div className="relative flex items-center">
          {/* Left Slide Arrow */}
          <button
            type="button"
            onClick={() => scrollTabs("left")}
            aria-label="Slide categories left"
            className="absolute left-1 sm:left-2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white shadow-md border border-gray-200/90 flex items-center justify-center text-gray-700 hover:text-[#1A7A6E] hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Scrollable Tabs */}
          <div
            ref={scrollContainerRef}
            className="w-full bg-white rounded-2xl md:rounded-full p-1.5 sm:p-2 shadow-sm border border-gray-200/80 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar scrollbar-none [&::-webkit-scrollbar]:hidden scroll-smooth px-11 sm:px-12"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {categoryPills.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? "bg-[#1A7A6E] text-white shadow-md shadow-[#1A7A6E]/20"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/70"
                }`}
                style={{ borderRadius: "9999px" }}
              >
                {cat.icon && <span>{cat.icon}</span>}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Right Slide Arrow */}
          <button
            type="button"
            onClick={() => scrollTabs("right")}
            aria-label="Slide categories right"
            className="absolute right-1 sm:right-2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white shadow-md border border-gray-200/90 flex items-center justify-center text-gray-700 hover:text-[#1A7A6E] hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Products Grid ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Count Bar */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-6 px-1">
          <span>
            Showing <strong className="text-gray-800">{filteredProducts.length}</strong> authentic products
            {selectedCategory !== "all" && (
              <span> in {categories.find((c) => c.slug === selectedCategory)?.name || selectedCategory}</span>
            )}
          </span>
          {selectedCategory !== "all" && (
            <button
              onClick={() => setSelectedCategory("all")}
              className="text-[#FF6500] hover:underline font-semibold cursor-pointer"
            >
              Reset to All
            </button>
          )}
        </div>

        {loading ? (
          <div className="py-24 text-center">
            <RefreshCw className="w-8 h-8 text-[#1A7A6E] animate-spin mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-600">Loading Ceylon artisan collection...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-200/80 p-8 max-w-xl mx-auto shadow-sm">
            <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#1A1A2E] mb-1">No products found</h3>
            <p className="text-xs text-gray-500 mb-5">
              We currently don&apos;t have any products listed in this specific category.
            </p>
            <button
              onClick={() => setSelectedCategory("all")}
              className="px-5 py-2.5 rounded-full bg-[#1A7A6E] text-white text-xs font-bold shadow-md hover:bg-[#156359] transition-all cursor-pointer"
            >
              View All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((prod, idx) => {
              const whatsappText = prod.inquiryMessage
                ? prod.inquiryMessage
                : `Hi Ominiyet Villa, I am interested in inquiring about ${prod.name}`;

              return (
                <motion.div
                  key={prod.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.45, delay: (idx % 8) * 0.06 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-56 overflow-hidden bg-gray-100">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                        style={{ backgroundImage: `url(${prod.image})` }}
                      />
                      {prod.badge && (
                        <div className="absolute top-3 right-3">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1A1A2E]/85 text-white backdrop-blur-xs shadow-xs">
                            {prod.badge}
                          </span>
                        </div>
                      )}
                      {prod.origin && (
                        <div className="absolute bottom-3 left-3">
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white/90 text-gray-800 backdrop-blur-xs shadow-xs flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[#FF6500]" />
                            {prod.origin}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      {prod.tag && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF6500] block mb-1">
                          {prod.tag}
                        </span>
                      )}
                      <h3 className="text-base font-bold text-[#1A1A2E] leading-snug mb-2 group-hover:text-[#FF6500] transition-colors">
                        {prod.name}
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed mb-4 line-clamp-3">
                        {prod.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-gray-50 flex items-center justify-between">
                    <motion.a
                      whileTap={{ scale: 0.96 }}
                      whileHover={{ scale: 1.02 }}
                      href={`https://wa.me/94706459413?text=${encodeURIComponent(whatsappText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-full bg-[#1A7A6E] hover:bg-[#156359] text-white text-xs font-bold transition-all shadow-xs active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer text-center"
                      style={{ borderRadius: "9999px" }}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Inquire on WhatsApp</span>
                    </motion.a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
