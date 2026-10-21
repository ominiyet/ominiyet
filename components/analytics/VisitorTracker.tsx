"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export default function VisitorTracker() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    // Only track if pathname changed in this session or on initial load
    if (lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;

    const sendTrack = async (lat?: number | null, lng?: number | null, accuracy?: number | null) => {
      try {
        const payload = {
          latitude: typeof lat === "number" ? lat : null,
          longitude: typeof lng === "number" ? lng : null,
          accuracy: typeof accuracy === "number" ? accuracy : null,
          pageUrl: typeof window !== "undefined" ? window.location.href : pathname,
          referrer: typeof document !== "undefined" ? document.referrer : "",
          userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
        };

        await fetch(`${API_BASE}/api/v1/public/visitors/track`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
      } catch {
        // Silently handle any tracking network error
      }
    };

    // Attempt geolocation with live hardware/network reading (no cached coords)
    if (typeof navigator !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          sendTrack(
            position.coords.latitude,
            position.coords.longitude,
            position.coords.accuracy
          );
        },
        () => {
          // Geolocation was denied, unavailable, or timed out - track visit with IP only
          sendTrack(null, null, null);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0, // Ensure fresh real-time sensor reading, never cached!
        }
      );
    } else {
      sendTrack(null, null, null);
    }
  }, [pathname]);

  return null;
}
