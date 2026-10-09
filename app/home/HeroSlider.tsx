"use client";

import { useEffect, useState, useCallback } from "react";

export interface SlideItem {
  id?: string;
  image: string;
  location: string;
  label: string;
  sub: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  showPrimaryButton?: boolean;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  showSecondaryButton?: boolean;
  destinationName?: string;
  destinationImage?: string;
}

const DEFAULT_SLIDES: SlideItem[] = [
  {
    image: "https://srilankatravellife.com/wp-content/uploads/2025/11/Sigiriya_Rock_fortress.webp",
    location: "SIGIRIYA ROCK FORTRESS",
    label: "Ancient Wonder of the World",
    sub: "Rise above the clouds at the 5th-century citadel carved into volcanic rock.",
    primaryButtonText: "Browse Packages",
    primaryButtonLink: "#packages",
    showPrimaryButton: true,
    secondaryButtonText: "Chat on WhatsApp",
    secondaryButtonLink: "https://wa.me/94706459413",
    showSecondaryButton: true,
    destinationName: "Sigiriya",
    destinationImage: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=200&q=70",
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM99bNUvWQ6ja5IHXhcB5qH3SWNTmh3l58_QYCuJX83mD4ZDpOoqyIjR0a&s=10",
    location: "ELLA NINE ARCH BRIDGE",
    label: "The Bridge in the Mist",
    sub: "Watch tea trains roll through jungle-clad arches in the heart of the highlands.",
    primaryButtonText: "Browse Packages",
    primaryButtonLink: "#packages",
    showPrimaryButton: true,
    secondaryButtonText: "Chat on WhatsApp",
    secondaryButtonLink: "https://wa.me/94706459413",
    showSecondaryButton: true,
    destinationName: "Ella Bridge",
    destinationImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&q=70",
  },
  {
    image: "https://djpadb6zmchmi.cloudfront.net/2020/05/4043_banner.jpg",
    location: "HIKKADUWA BEACH",
    label: "Coral Reef on the Doorstep",
    sub: "Drift over rainbow reefs just metres from the shore on Sri Lanka's south coast.",
    primaryButtonText: "Browse Packages",
    primaryButtonLink: "#packages",
    showPrimaryButton: true,
    secondaryButtonText: "Chat on WhatsApp",
    secondaryButtonLink: "https://wa.me/94706459413",
    showSecondaryButton: true,
    destinationName: "Hikkaduwa",
    destinationImage: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=200&q=70",
  },
  {
    image: "https://cdn.getyourguide.com/image/format=auto%2Cfit=crop%2Cgravity=auto%2Cquality=60%2Cwidth=400%2Cheight=265%2Cdpr=2/tour_img/4bf6462eb7c4ce946b194a1bb4339daa8fa16888d6a9bd6bfdf643249199373b.jpg",
    location: "KANDY — HILL CAPITAL",
    label: "Sacred City of the Highlands",
    sub: "Home to the Temple of the Tooth and the last royal palace of Lankan kings.",
    primaryButtonText: "Browse Packages",
    primaryButtonLink: "#packages",
    showPrimaryButton: true,
    secondaryButtonText: "Chat on WhatsApp",
    secondaryButtonLink: "https://wa.me/94706459413",
    showSecondaryButton: true,
  },
  {
    image: "https://cdn.lakpura.com/cdn-cgi/image/width=1600,format=auto/cfimg/7/5/4/4/75440377d49878c938fd82293f9c5424.jpg",
    location: "RAVANA FALLS, ELLA",
    label: "Waterfalls Through the Jungle",
    sub: "Cascading through dense forest, Ravana Falls is one of the island's widest drops.",
    primaryButtonText: "Browse Packages",
    primaryButtonLink: "#packages",
    showPrimaryButton: true,
    secondaryButtonText: "Chat on WhatsApp",
    secondaryButtonLink: "https://wa.me/94706459413",
    showSecondaryButton: true,
  },
];

const DEFAULT_DESTINATIONS = [
  {
    name: "Sigiriya",
    image: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=200&q=70",
  },
  {
    name: "Ella Bridge",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&q=70",
  },
  {
    name: "Hikkaduwa",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=200&q=70",
  },
];

export default function HeroSlider() {
  const [slides, setSlides] = useState<SlideItem[]>(DEFAULT_SLIDES);
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  // Fetch dynamic hero slides from backend API
  useEffect(() => {
    async function fetchDynamicSlides() {
      try {
        const res = await fetch("http://localhost:8082/api/v1/public/hero-slides", {
          cache: "no-store",
        });
        if (!res.ok) return;
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          const mapped: SlideItem[] = json.data.map((item: any) => ({
            id: item.id,
            image: item.imageUrl,
            location: item.location,
            label: item.label,
            sub: item.subTitle || "",
            primaryButtonText: item.primaryButtonText || "Browse Packages",
            primaryButtonLink: item.primaryButtonLink || "#packages",
            showPrimaryButton: item.showPrimaryButton !== false,
            secondaryButtonText: item.secondaryButtonText || "Chat on WhatsApp",
            secondaryButtonLink: item.secondaryButtonLink || "https://wa.me/94706459413",
            showSecondaryButton: item.showSecondaryButton !== false,
            destinationName: item.destinationName,
            destinationImage: item.destinationImage,
          }));
          setSlides(mapped);
        }
      } catch (err) {
        console.warn("Could not load dynamic hero slides from API, using default fallback.", err);
      }
    }

    fetchDynamicSlides();
  }, []);

  const goTo = useCallback(
    (idx: number) => {
      if (transitioning || idx === current) return;
      setTransitioning(true);
      setTimeout(() => {
        setCurrent(idx);
        setTransitioning(false);
      }, 600);
    },
    [current, transitioning]
  );

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current, goTo, slides.length]);

  if (!slides || slides.length === 0) return null;

  const currentSlide = slides[current] || slides[0];

  // Dynamic destination thumbnails
  const dynamicDestinations = slides
    .filter((s) => s.destinationName && s.destinationImage)
    .map((s) => ({
      name: s.destinationName as string,
      image: s.destinationImage as string,
    }));

  const destinationsToRender =
    dynamicDestinations.length > 0 ? dynamicDestinations : DEFAULT_DESTINATIONS;

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: "100vh", minHeight: "100vh" }}
    >
      {/* ── Slide backgrounds ── */}
      {slides.map((slide, i) => (
        <div
          key={slide.id || i}
          aria-hidden={i !== current}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transition: "opacity 0.9s ease",
            opacity: i === current ? 1 : 0,
            zIndex: i === current ? 1 : 0,
          }}
        />
      ))}

      {/* ── Gradient overlay — uses --color-primary (#1A1A2E) ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(105deg, var(--color-primary) 0%, rgba(26,26,46,0.70) 42%, rgba(26,26,46,0.18) 100%)",
          zIndex: 2,
        }}
      />

      {/* ── Right sidebar cards ── */}
      <div
        className="hidden lg:flex flex-col gap-2 absolute right-5 z-10"
        style={{ top: "calc(5% + 100px)" }}
      >
        {/* Rating badge */}
        <div
          className="flex items-start gap-2.5 rounded-xl px-3 py-2.5"
          style={{
            background: "rgba(26,26,46,0.82)",
            backdropFilter: "blur(10px)",
            border: "1px solid var(--color-border)",
            minWidth: 190,
          }}
        >
          <div>
            <div className="flex gap-0.5 mb-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-3 h-3" viewBox="0 0 12 12" fill="var(--color-accent)">
                  <path d="M6 1l1.4 2.9L11 4.4l-2.5 2.4.6 3.5L6 8.7 2.9 10.3l.6-3.5L1 4.4l3.6-.5z" />
                </svg>
              ))}
            </div>
            <p className="text-white font-semibold text-xs leading-tight">Lonely Planet</p>
            <p className="text-xs leading-tight mt-0.5" style={{ color: "var(--color-secondary)" }}>
              Sri Lanka — #1 Country<br />to Visit 2026
            </p>
          </div>
        </div>

        {/* Destination thumbnail cards */}
        {destinationsToRender.slice(0, 3).map((d) => (
          <div
            key={d.name}
            className="flex items-center gap-0 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
            style={{
              background: "rgba(26,26,46,0.78)",
              backdropFilter: "blur(8px)",
              border: "1px solid var(--color-border)",
              minWidth: 190,
            }}
          >
            <img
              src={d.image}
              alt={d.name}
              className="w-14 h-11 object-cover shrink-0"
            />
            <span className="text-white text-xs font-medium px-3">{d.name}</span>
          </div>
        ))}
      </div>

      {/* ── Hero copy ── */}
      <div
        className="absolute inset-0 z-10 flex flex-col justify-center px-6 sm:px-10 lg:px-16"
        style={{ paddingTop: "100px", maxWidth: 660 }}
      >
        {/* Location eyebrow — uses --color-info tint */}
        <div
          className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-full w-fit text-xs font-medium tracking-wide uppercase"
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
          {currentSlide.location}
        </div>

        {/* Headline */}
        <h1
          className="text-white font-bold leading-tight mb-2"
          style={{ fontSize: "clamp(2.2rem, 5.5vw, 3.8rem)", fontFamily: "var(--font-sans)" }}
        >
          {currentSlide.label}
        </h1>

        {/* Accent line — uses --color-accent (#FF6500) */}
        <div
          className="mb-5"
          style={{ width: 56, height: 3, borderRadius: 9999, background: "var(--color-accent)" }}
        />

        {/* Body */}
        <p
          className="mb-8 leading-relaxed"
          style={{
            fontSize: "clamp(0.875rem, 1.4vw, 1rem)",
            maxWidth: 460,
            color: "rgba(255,255,255,0.72)",
          }}
        >
          {currentSlide.sub}
        </p>

        {/* CTAs (Dynamic from Admin Backend) */}
        <div className="flex flex-wrap gap-3">
          {currentSlide.showPrimaryButton !== false && (
            <a
              href={currentSlide.primaryButtonLink || "#packages"}
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer"
              style={{ background: "var(--color-accent)", color: "#ffffff" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "var(--color-danger)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "var(--color-accent)";
              }}
            >
              <span>{currentSlide.primaryButtonText || "Browse Packages"}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          )}

          {currentSlide.showSecondaryButton !== false && (
            <a
              href={currentSlide.secondaryButtonLink || "https://wa.me/94706459413"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "#ffffff",
                border: "1px solid rgba(255,255,255,0.25)",
                backdropFilter: "blur(4px)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.16)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.08)";
              }}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span>{currentSlide.secondaryButtonText || "Chat on WhatsApp"}</span>
            </a>
          )}
        </div>
      </div>

      {/* ── Slide progress dots ── */}
      <div
        className="absolute z-10 flex items-center gap-2"
        style={{ bottom: "5%", left: "clamp(1.5rem, 4vw, 4rem)" }}
      >
        {slides.map((slide, i) => (
          <button
            key={slide.id || i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            style={{
              width: i === current ? 30 : 8,
              height: 4,
              borderRadius: 9999,
              background: i === current ? "var(--color-accent)" : "var(--color-border)",
              border: "none",
              cursor: "pointer",
              transition: "width 0.4s ease, background 0.3s ease",
              padding: 0,
            }}
          />
        ))}
      </div>

      {/* ── Slide counter, bottom right ── */}
      <div
        className="absolute z-10 hidden sm:flex items-center gap-2"
        style={{ bottom: "5%", right: "clamp(1.5rem, 4vw, 4rem)" }}
      >
        <span
          className="font-bold text-sm tabular-nums"
          style={{ color: "var(--color-accent)" }}
        >
          {String(current + 1).padStart(2, "0")}
        </span>
        <span style={{ color: "var(--color-secondary)", fontSize: "0.75rem" }}>
          / {String(slides.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}