"use client";

import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TransitionData {
  fromImage: string;
  direction: "next" | "prev";
  key: number;
}

export interface SlideItem {
  id?: string;
  image: string;
  mobileImage?: string;
  location: string;
  label: string;
  sub: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  showPrimaryButton?: boolean;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  showSecondaryButton?: boolean;
  whatsappText?: string;
  whatsappLink?: string;
  showWhatsapp?: boolean;
  telegramText?: string;
  telegramLink?: string;
  showTelegram?: boolean;
}

export interface HeroSettingData {
  heroMode: "SLIDER" | "VIDEO";
  videoDesktopUrl?: string;
  videoMobileUrl?: string;
  videoLocation?: string;
  videoTitle?: string;
  videoSubTitle?: string;
  videoPrimaryButtonText?: string;
  videoPrimaryButtonLink?: string;
  videoShowPrimaryButton?: boolean;
  videoSecondaryButtonText?: string;
  videoSecondaryButtonLink?: string;
  videoShowSecondaryButton?: boolean;
  videoWhatsappText?: string;
  videoWhatsappLink?: string;
  videoShowWhatsapp?: boolean;
  videoTelegramText?: string;
  videoTelegramLink?: string;
  videoShowTelegram?: boolean;
}

const DEFAULT_SLIDES: SlideItem[] = [
  {
    id: "default-1",
    image: "https://srilankatravellife.com/wp-content/uploads/2025/11/Sigiriya_Rock_fortress.webp",
    mobileImage: "https://srilankatravellife.com/wp-content/uploads/2025/11/Sigiriya_Rock_fortress.webp",
    location: "SIGIRIYA ROCK FORTRESS",
    label: "Ancient Wonder of Sri Lanka",
    sub: "Rise above the clouds at the 5th-century citadel carved into volcanic rock with our expert English-speaking private chauffeur.",
    primaryButtonText: "Explore Packages",
    primaryButtonLink: "/packages",
    showPrimaryButton: true,
    secondaryButtonText: "Chat on WhatsApp",
    secondaryButtonLink: "https://wa.me/94706459413",
    showSecondaryButton: true,
    showWhatsapp: true,
    whatsappText: "Chat on WhatsApp",
    whatsappLink: "https://wa.me/94706459413",
  },
  {
    id: "default-2",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM99bNUvWQ6ja5IHXhcB5qH3SWNTmh3l58_QYCuJX83mD4ZDpOoqyIjR0a&s=10",
    mobileImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM99bNUvWQ6ja5IHXhcB5qH3SWNTmh3l58_QYCuJX83mD4ZDpOoqyIjR0a&s=10",
    location: "ELLA NINE ARCH BRIDGE",
    label: "The Bridge in the Mist",
    sub: "Watch iconic tea trains roll through jungle-clad arches in the heart of Sri Lanka's emerald highlands.",
    primaryButtonText: "Explore Packages",
    primaryButtonLink: "/packages",
    showPrimaryButton: true,
    secondaryButtonText: "Chat on WhatsApp",
    secondaryButtonLink: "https://wa.me/94706459413",
    showSecondaryButton: true,
    showWhatsapp: true,
    whatsappText: "Chat on WhatsApp",
    whatsappLink: "https://wa.me/94706459413",
  },
  {
    id: "default-3",
    image: "https://cdn.lakpura.com/cdn-cgi/image/width=1600,format=auto/cfimg/7/5/4/4/75440377d49878c938fd82293f9c5424.jpg",
    mobileImage: "https://cdn.lakpura.com/cdn-cgi/image/width=1600,format=auto/cfimg/7/5/4/4/75440377d49878c938fd82293f9c5424.jpg",
    location: "RAVANA FALLS, ELLA",
    label: "Cascading Highlands & Wildlife Safaris",
    sub: "Experience wildlife encounters, misty tea hills, and scenic golden shores in total private A/C comfort.",
    primaryButtonText: "Explore Packages",
    primaryButtonLink: "/packages",
    showPrimaryButton: true,
    secondaryButtonText: "Chat on WhatsApp",
    secondaryButtonLink: "https://wa.me/94706459413",
    showSecondaryButton: true,
    showWhatsapp: true,
    whatsappText: "Chat on WhatsApp",
    whatsappLink: "https://wa.me/94706459413",
  },
];

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function TelegramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
    </svg>
  );
}

export default function HeroSlider() {
  const [heroSetting, setHeroSetting] = useState<HeroSettingData | null>(null);
  const [slides, setSlides] = useState<SlideItem[]>(DEFAULT_SLIDES);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [transitionData, setTransitionData] = useState<TransitionData | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const transitionTimerRef = useRef<NodeJS.Timeout | null>(null);

  const API_BASE = useMemo(() => {
    return (
      process.env.NEXT_PUBLIC_API_BASE_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "http://localhost:8082"
    );
  }, []);

  // Preload slide images for seamless transitions
  useEffect(() => {
    if (!slides || slides.length === 0) return;
    slides.forEach((slide) => {
      if (slide.image) {
        const img = new Image();
        img.src = slide.image;
      }
      if (slide.mobileImage) {
        const img = new Image();
        img.src = slide.mobileImage;
      }
    });
  }, [slides]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  // Detect screen size for responsive media (Desktop vs Mobile)
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fetch purely dynamic hero configuration and slides from the backend API
  useEffect(() => {
    async function fetchHeroData() {
      setLoading(true);
      try {
        const [settingRes, slidesRes] = await Promise.all([
          fetch(`${API_BASE}/api/v1/public/hero-settings`, { cache: "no-store" }).catch(() => null),
          fetch(`${API_BASE}/api/v1/public/hero-slides`, { cache: "no-store" }).catch(() => null),
        ]);

        // 1. Process Hero Setting
        if (settingRes && settingRes.ok) {
          const settingJson = await settingRes.json();
          if (settingJson.success && settingJson.data) {
            setHeroSetting(settingJson.data);
          }
        }

        // 2. Process Hero Slides
        if (slidesRes && slidesRes.ok) {
          const slidesJson = await slidesRes.json();
          if (slidesJson.success && Array.isArray(slidesJson.data) && slidesJson.data.length > 0) {
            const mapped: SlideItem[] = slidesJson.data.map((item: any) => ({
              id: item.id,
              image: item.imageUrl,
              mobileImage: item.mobileImageUrl || item.imageUrl,
              location: item.location || "",
              label: item.label || "",
              sub: item.subTitle || "",
              primaryButtonText: item.primaryButtonText || "",
              primaryButtonLink: item.primaryButtonLink || "",
              showPrimaryButton: Boolean(item.showPrimaryButton && item.primaryButtonText),
              secondaryButtonText: item.secondaryButtonText || "",
              secondaryButtonLink: item.secondaryButtonLink || "",
              showSecondaryButton: Boolean(item.showSecondaryButton),
              whatsappText: item.whatsappText || item.secondaryButtonText || "WhatsApp",
              whatsappLink: item.whatsappLink || item.secondaryButtonLink || "https://wa.me/94706459413",
              showWhatsapp: item.showWhatsapp !== undefined ? Boolean(item.showWhatsapp) : Boolean(item.showSecondaryButton ?? true),
              telegramText: item.telegramText || "Telegram",
              telegramLink: item.telegramLink || "https://t.me/+94706459413",
              showTelegram: item.showTelegram !== undefined ? Boolean(item.showTelegram) : Boolean(item.telegramLink),
            }));
            setSlides(mapped);
          }
        }
      } catch (err) {
        console.error("Failed to load hero banner data from backend API:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchHeroData();
  }, [API_BASE]);

  const goTo = useCallback(
    (idx: number, forcedDir?: "next" | "prev") => {
      if (transitioning || idx === current || slides.length <= 1) return;

      const dir =
        forcedDir ||
        (idx > current
          ? current === 0 && idx === slides.length - 1
            ? "prev"
            : "next"
          : current === slides.length - 1 && idx === 0
          ? "next"
          : "prev");

      const fromSlide = slides[current];
      const fromImage =
        isMobile && fromSlide?.mobileImage
          ? fromSlide.mobileImage
          : fromSlide?.image || "";

      setDirection(dir);
      setTransitioning(true);
      setTransitionData({
        fromImage,
        direction: dir,
        key: Date.now(),
      });
      setCurrent(idx);

      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }

      transitionTimerRef.current = setTimeout(() => {
        setTransitionData(null);
        setTransitioning(false);
      }, 1350);
    },
    [current, transitioning, slides, isMobile]
  );

  // Auto-advance slides in SLIDER mode
  useEffect(() => {
    if (heroSetting?.heroMode === "VIDEO") return;
    if (slides.length <= 1) return;
    if (isPaused) return;

    const timer = setInterval(() => {
      goTo((current + 1) % slides.length, "next");
    }, 5500);
    return () => clearInterval(timer);
  }, [current, goTo, slides.length, heroSetting?.heroMode, isPaused]);

  // While fetching from API, show a neutral dark section to avoid layout shift
  if (loading) {
    return (
      <section
        className="relative w-full overflow-hidden bg-[#1A1A2E] hero-slider-height"
      />
    );
  }

  const isVideoMode = heroSetting?.heroMode === "VIDEO";

  // ═════════════════════════════════════════════════════════════════════════
  // MODE 1: HERO VIDEO (Purely Dynamic Data)
  // ═════════════════════════════════════════════════════════════════════════
  if (isVideoMode) {
    const activeVideoUrl = isMobile
      ? heroSetting?.videoMobileUrl || heroSetting?.videoDesktopUrl || ""
      : heroSetting?.videoDesktopUrl || heroSetting?.videoMobileUrl || "";

    const videoLocation = heroSetting?.videoLocation;
    const videoTitle = heroSetting?.videoTitle;
    const videoSub = heroSetting?.videoSubTitle;
    const showPrimary = Boolean(heroSetting?.videoShowPrimaryButton && heroSetting?.videoPrimaryButtonText);

    const showWhatsapp = heroSetting?.videoShowWhatsapp !== undefined
      ? Boolean(heroSetting.videoShowWhatsapp)
      : Boolean(heroSetting?.videoShowSecondaryButton ?? true);
    const whatsappText = heroSetting?.videoWhatsappText || heroSetting?.videoSecondaryButtonText || "WhatsApp";
    const whatsappLink = heroSetting?.videoWhatsappLink || heroSetting?.videoSecondaryButtonLink || "https://wa.me/94706459413";

    const showTelegram = heroSetting?.videoShowTelegram !== undefined
      ? Boolean(heroSetting.videoShowTelegram)
      : Boolean(heroSetting?.videoTelegramLink);
    const telegramText = heroSetting?.videoTelegramText || "Telegram";
    const telegramLink = heroSetting?.videoTelegramLink || "https://t.me/+94706459413";

    // If no video or content is configured in video mode, render nothing
    if (!activeVideoUrl && !videoTitle) {
      return null;
    }

    return (
      <section
        className="relative w-full overflow-hidden hero-slider-height"
      >
        {/* Background Video Player (Responsive stream) */}
        {activeVideoUrl && (
          <video
            key={activeVideoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{ zIndex: 0 }}
          >
            <source src={activeVideoUrl} type="video/mp4" />
          </video>
        )}

        {/* Full Page Gradient Overlay (Desktop Only) */}
        <div
          className="hidden sm:block absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(105deg, var(--color-primary) 0%, rgba(26,26,46,0.70) 42%, rgba(26,26,46,0.18) 100%)",
            zIndex: 2,
          }}
        />

        {/* Hero Copy (Mobile: 15px padded 0.5 opacity panel | Desktop: Clean text directly over full page overlay) */}
        <div
          className="absolute inset-0 z-10 flex flex-col justify-center px-4 sm:px-10 lg:px-16 pointer-events-none"
          style={{ paddingTop: "90px" }}
        >
          <div
            className="pointer-events-auto w-full sm:w-auto sm:max-w-[720px] rounded-2xl sm:rounded-none border border-white/15 sm:border-0 shadow-2xl sm:shadow-none p-[15px] sm:p-0 bg-[#1A1A2E]/50 sm:bg-transparent"
          >
            {videoLocation && (
              <div
                className="inline-flex items-center gap-2 mb-3 sm:mb-5 px-3 py-1 rounded-full w-fit text-xs font-medium tracking-wide uppercase"
                style={{
                  background: "var(--color-info-tint-12)",
                  border: "1px solid var(--color-info)",
                  color: "var(--color-info-hover)",
                }}
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{videoLocation}</span>
              </div>
            )}

            {videoTitle && (
              <h1
                className="text-white font-bold leading-tight mb-2"
                style={{ fontSize: "clamp(1.85rem, 5vw, 3.8rem)", fontFamily: "var(--font-sans)" }}
              >
                {videoTitle}
              </h1>
            )}

            {videoTitle && (
              <div
                className="mb-3 sm:mb-5"
                style={{ width: 56, height: 3, borderRadius: 9999, background: "var(--color-accent)" }}
              />
            )}

            {videoSub && (
              <p
                className="mb-4 sm:mb-8 leading-relaxed"
                style={{
                  fontSize: "clamp(0.85rem, 1.3vw, 1rem)",
                  maxWidth: 520,
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                {videoSub}
              </p>
            )}

            {/* Action & Contact Buttons: Primary */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              {showPrimary && (
                <a
                  href={heroSetting.videoPrimaryButtonLink || "#"}
                  className="w-full sm:w-auto justify-center flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer shadow-lg hover:brightness-110 active:scale-95 text-center"
                  style={{ background: "var(--color-accent)", color: "#ffffff" }}
                >
                  <span>{heroSetting.videoPrimaryButtonText}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ═════════════════════════════════════════════════════════════════════════
  // MODE 2: RESPONSIVE IMAGE SLIDER (With Curated Fallback)
  // ═════════════════════════════════════════════════════════════════════════
  const activeSlides = slides && slides.length > 0 ? slides : DEFAULT_SLIDES;
  const currentSlide = activeSlides[current] || activeSlides[0];

  const showSlidePrimary = Boolean(currentSlide.showPrimaryButton && currentSlide.primaryButtonText);
  const showSlideWhatsapp = currentSlide.showWhatsapp !== undefined
    ? Boolean(currentSlide.showWhatsapp)
    : Boolean(currentSlide.showSecondaryButton ?? true);
  const slideWhatsappText = currentSlide.whatsappText || currentSlide.secondaryButtonText || "WhatsApp";
  const slideWhatsappLink = currentSlide.whatsappLink || currentSlide.secondaryButtonLink || "https://wa.me/94706459413";

  const showSlideTelegram = currentSlide.showTelegram !== undefined
    ? Boolean(currentSlide.showTelegram)
    : Boolean(currentSlide.telegramLink);
  const slideTelegramText = currentSlide.telegramText || "Telegram";
  const slideTelegramLink = currentSlide.telegramLink || "https://t.me/+94706459413";

  const numRows = 6;
  const numCols = isMobile ? 4 : 8;

  const currentSlideImage =
    isMobile && currentSlide.mobileImage
      ? currentSlide.mobileImage
      : currentSlide.image;

  return (
    <section
      className="relative w-full overflow-hidden hero-slider-height"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 3D Shatter / Row Transition Styles */}
      <style>{`
        @keyframes ominiyetBreak3DLeft {
          0% {
            transform: perspective(1400px) translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg) scale(1);
            opacity: 1;
            filter: brightness(1);
          }
          18% {
            transform: perspective(1400px) translate3d(-10px, 0, 26px) rotateY(-14deg) rotateX(var(--rx, 0deg)) scale(1.02);
            filter: brightness(1.22);
            opacity: 1;
          }
          100% {
            transform: perspective(1400px) translate3d(-140%, 0, -280px) rotateY(-82deg) rotateX(var(--rx, 0deg)) scale(0.82);
            opacity: 0;
            filter: brightness(0.35);
          }
        }

        @keyframes ominiyetBreak3DRight {
          0% {
            transform: perspective(1400px) translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg) scale(1);
            opacity: 1;
            filter: brightness(1);
          }
          18% {
            transform: perspective(1400px) translate3d(10px, 0, 26px) rotateY(14deg) rotateX(var(--rx, 0deg)) scale(1.02);
            filter: brightness(1.22);
            opacity: 1;
          }
          100% {
            transform: perspective(1400px) translate3d(140%, 0, -280px) rotateY(82deg) rotateX(var(--rx, 0deg)) scale(0.82);
            opacity: 0;
            filter: brightness(0.35);
          }
        }

        @keyframes ominiyetIncomingSlide {
          0% {
            transform: scale(1.06);
            filter: brightness(0.92);
          }
          100% {
            transform: scale(1);
            filter: brightness(1);
          }
        }
      `}</style>

      {/* Base Active / Incoming Slide (Always underneath) */}
      <div
        key={`current-slide-${current}`}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${currentSlideImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 1,
          animation: transitionData
            ? "ominiyetIncomingSlide 1.25s cubic-bezier(0.2, 0.8, 0.2, 1) forwards"
            : "none",
        }}
      />

      {/* 3D Shattered Rows & Pieces Transition Layer */}
      {transitionData && (
        <div
          key={`breaking-layer-${transitionData.key}`}
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{
            zIndex: 2,
            perspective: "1400px",
            perspectiveOrigin: "50% 50%",
            transformStyle: "preserve-3d",
          }}
        >
          {Array.from({ length: numRows }).map((_, r) => {
            const rx = (r - (numRows - 1) / 2) * 5;
            return (
              <div
                key={`row-${r}`}
                style={{
                  position: "absolute",
                  top: `${(r * 100) / numRows}%`,
                  left: 0,
                  width: "100%",
                  height: `${100 / numRows}%`,
                  transformStyle: "preserve-3d",
                }}
              >
                {Array.from({ length: numCols }).map((_, c) => {
                  const pieceWidth = 100 / numCols;
                  const rowDelay = r * 0.07;
                  const colDelay =
                    (transitionData.direction === "next"
                      ? c
                      : numCols - 1 - c) * 0.025;
                  const delay = rowDelay + colDelay;
                  const animName =
                    transitionData.direction === "next"
                      ? "ominiyetBreak3DLeft"
                      : "ominiyetBreak3DRight";

                  return (
                    <div
                      key={`piece-${r}-${c}`}
                      style={{
                        position: "absolute",
                        left: `${c * pieceWidth}%`,
                        top: 0,
                        width: `${pieceWidth}%`,
                        height: "100%",
                        overflow: "hidden",
                        transformStyle: "preserve-3d",
                        animation: `${animName} 0.75s cubic-bezier(0.25, 1, 0.5, 1) ${delay}s forwards`,
                        willChange: "transform, opacity",
                        boxShadow: "0 0 1px rgba(0,0,0,0.35)",
                        ...({ "--rx": `${rx}deg` } as React.CSSProperties),
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          top: `-${r * 100}%`,
                          left: `-${c * 100}%`,
                          width: `${numCols * 100}%`,
                          height: `${numRows * 100}%`,
                          backgroundImage: `url(${transitionData.fromImage})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      />
                      {/* Subtle 3D Depth / Lighting Glaze */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(0,0,0,0.22) 100%)",
                          pointerEvents: "none",
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}

      {/* Full Page Gradient Overlay (Desktop Only) */}
      <div
        className="hidden sm:block absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg, var(--color-primary) 0%, rgba(26,26,46,0.70) 42%, rgba(26,26,46,0.18) 100%)",
          zIndex: 3,
        }}
      />

      {/* Hero Copy (Mobile: 15px padded 0.5 opacity panel | Desktop: Clean text directly over full page overlay) */}
      <div
        className="absolute inset-0 z-10 flex flex-col justify-center px-4 sm:px-10 lg:px-16 pointer-events-none"
        style={{ paddingTop: "90px" }}
      >
        <div
          className="pointer-events-auto w-full sm:w-auto sm:max-w-[720px] rounded-2xl sm:rounded-none border border-white/15 sm:border-0 shadow-2xl sm:shadow-none p-[15px] sm:p-0 bg-[#1A1A2E]/50 sm:bg-transparent"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide.id || current}
              custom={direction}
              variants={{
                enter: (dir: "next" | "prev") => ({
                  opacity: 0,
                  x: dir === "next" ? 24 : -24,
                }),
                center: {
                  opacity: 1,
                  x: 0,
                },
                exit: (dir: "next" | "prev") => ({
                  opacity: 0,
                  x: dir === "next" ? -24 : 24,
                }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            >
              {currentSlide.location && (
                <div
                  className="inline-flex items-center gap-2 mb-3 sm:mb-5 px-3 py-1 rounded-full w-fit text-xs font-medium tracking-wide uppercase"
                  style={{
                    background: "var(--color-info-tint-12)",
                    border: "1px solid var(--color-info)",
                    color: "var(--color-info-hover)",
                  }}
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{currentSlide.location}</span>
                </div>
              )}

              {currentSlide.label && (
                <h1
                  className="text-white font-bold leading-tight mb-2"
                  style={{ fontSize: "clamp(1.85rem, 5vw, 3.8rem)", fontFamily: "var(--font-sans)" }}
                >
                  {currentSlide.label}
                </h1>
              )}

              {currentSlide.label && (
                <div
                  className="mb-3 sm:mb-5"
                  style={{ width: 56, height: 3, borderRadius: 9999, background: "var(--color-accent)" }}
                />
              )}

              {currentSlide.sub && (
                <p
                  className="mb-4 sm:mb-8 leading-relaxed"
                  style={{
                    fontSize: "clamp(0.85rem, 1.3vw, 1rem)",
                    maxWidth: 520,
                    color: "rgba(255,255,255,0.85)",
                  }}
                >
                  {currentSlide.sub}
                </p>
              )}

              {/* Action & Contact Buttons: Primary */}
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                {showSlidePrimary && (
                  <a
                    href={currentSlide.primaryButtonLink || "#"}
                    className="w-full sm:w-auto justify-center flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer shadow-lg hover:brightness-110 active:scale-95 text-center"
                    style={{ background: "var(--color-accent)", color: "#ffffff" }}
                  >
                    <span>{currentSlide.primaryButtonText}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide Navigation Arrows (Prev / Next) */}
      {slides.length > 1 && (
        <>
          <button
            onClick={() => goTo((current - 1 + slides.length) % slides.length, "prev")}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full hidden sm:flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-xl"
            style={{
              background: "rgba(0, 0, 0, 0.35)",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              backdropFilter: "blur(8px)",
            }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => goTo((current + 1) % slides.length, "next")}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full hidden sm:flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-xl"
            style={{
              background: "rgba(0, 0, 0, 0.35)",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              backdropFilter: "blur(8px)",
            }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Slide Progress Indicator Dots (Bottom Left) */}
      {slides.length > 1 && (
        <div
          className="absolute z-10 flex items-center gap-2 bottom-20 md:bottom-24"
          style={{ left: "clamp(1.5rem, 4vw, 4rem)" }}
        >
          {slides.map((slide, i) => (
            <button
              key={slide.id || i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              style={{
                width: i === current ? 32 : 8,
                height: 4,
                borderRadius: 9999,
                background: i === current ? "var(--color-accent)" : "rgba(255,255,255,0.3)",
                border: "none",
                cursor: "pointer",
                transition: "width 0.4s ease, background 0.3s ease",
                padding: 0,
              }}
            />
          ))}
        </div>
      )}

      {/* Slide Counter (Bottom Right) */}
      {slides.length > 1 && (
        <div
          className="absolute z-10 hidden sm:flex items-center gap-2 bottom-20 md:bottom-24"
          style={{ right: "clamp(1.5rem, 4vw, 4rem)" }}
        >
          <span
            className="font-bold text-sm tabular-nums"
            style={{ color: "var(--color-accent)" }}
          >
            {String(current + 1).padStart(2, "0")}
          </span>
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem" }}>
            / {String(slides.length).padStart(2, "0")}
          </span>
        </div>
      )}
    </section>
  );
}