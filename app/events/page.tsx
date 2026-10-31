"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar as CalendarIcon,
  MapPin,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import {
  EventItem,
  fetchActiveEvents,
  getYouTubeVideoId,
} from "@/lib/eventData";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SPECIAL_EVENTS: EventItem[] = [
  {
    id: "duruthu-poya-2026",
    slug: "duruthu-perahera",
    title: "Duruthu Perahera & Full Moon Poya",
    date: "January 3, 2026",
    eventDate: "2026-01-03",
    category: "POYA",
    badge: "Heritage & Full Moon",
    icon: "🌕",
    description:
      "Kelaniya Temple sacred annual procession with traditional drummers, fire acrobats, and caparisoned tusker elephants.",
    location: "Kelaniya Temple, Colombo",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
  },
  {
    id: "navam-poya-2026",
    slug: "navam-poya",
    title: "Navam Full Moon Poya & Perahera",
    date: "February 2, 2026",
    eventDate: "2026-02-02",
    category: "POYA",
    badge: "Full Moon Perahera",
    icon: "🌕",
    description:
      "Gangaramaya Temple illuminates Colombo with one of the most vibrant cultural and sacred pageants on the island.",
    location: "Gangaramaya Temple, Colombo",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
  },
  {
    id: "independence-day-2026",
    slug: "independence-day",
    title: "National Independence Day",
    date: "February 4, 2026",
    eventDate: "2026-02-04",
    category: "HOLIDAY",
    badge: "National Holiday",
    icon: "🇱🇰",
    description:
      "National celebrations, parades, and cultural ceremonies commemorating independence across the island.",
    location: "Colombo & Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&q=80",
  },
  {
    id: "medin-poya-2026",
    slug: "medin-poya",
    title: "Medin Full Moon Poya",
    date: "March 3, 2026",
    eventDate: "2026-03-03",
    category: "POYA",
    badge: "Sacred Full Moon",
    icon: "🌕",
    description:
      "Commemorating the Buddha's visit to his father's palace. Serene Buddhist observances at temples across the island.",
    location: "Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&q=80",
  },
  {
    id: "arugam-bay-surf-2026",
    slug: "arugam-bay-surf-classic",
    title: "Arugam Bay Surf Season & Classic",
    date: "March 15, 2026",
    eventDate: "2026-03-15",
    endDate: "2026-03-25",
    category: "SURFING",
    badge: "Ocean & Surf",
    icon: "🌊",
    description:
      "Top surfers from around the globe gather on the east coast for the annual surf competition at Asia's premier point break.",
    location: "Arugam Bay, East Coast",
    imageUrl: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=7X8iX3lHq7o",
  },
  {
    id: "bak-poya-2026",
    slug: "bak-poya",
    title: "Bak Full Moon Poya",
    date: "April 2, 2026",
    eventDate: "2026-04-02",
    category: "POYA",
    badge: "Sacred Full Moon",
    icon: "🌕",
    description:
      "Full moon national holiday marking peace and goodwill. White flower offerings and evening oil lanterns at coastal temples.",
    location: "Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&q=80",
  },
  {
    id: "new-year-2026",
    slug: "sinhala-tamil-new-year",
    title: "Sinhala & Tamil New Year (Aluth Avurudda)",
    date: "April 13 – 14, 2026",
    eventDate: "2026-04-13",
    endDate: "2026-04-14",
    category: "FESTIVAL",
    badge: "Major National Festival",
    icon: "🎆",
    description:
      "The island's grandest cultural festival — boiling milk pots, festive fireworks, traditional folk games, and sweet treats.",
    location: "Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=8K2s3uN9p1A",
  },
  {
    id: "vesak-festival-2026",
    slug: "vesak-festival",
    title: "Vesak Festival of Lanterns & Lights",
    date: "May 1 – 2, 2026",
    eventDate: "2026-05-01",
    endDate: "2026-05-02",
    category: "FESTIVAL",
    badge: "Festival of Lights",
    icon: "🏮",
    description:
      "The most luminous celebration in Sri Lanka. Streets and waterways glow with intricate illuminated paper lanterns.",
    location: "Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
  },
  {
    id: "poson-poya-2026",
    slug: "poson-poya",
    title: "Poson Full Moon Poya",
    date: "May 31, 2026",
    eventDate: "2026-05-31",
    category: "POYA",
    badge: "Mihintale Pilgrimage",
    icon: "🌕",
    description:
      "Commemorates the historic introduction of Buddhism to Sri Lanka. Devotees climb the illuminated sanctuary of Mihintale.",
    location: "Mihintale & Anuradhapura",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
  },
  {
    id: "esala-poya-2026",
    slug: "esala-poya",
    title: "Esala Full Moon Poya",
    date: "June 29, 2026",
    eventDate: "2026-06-29",
    category: "POYA",
    badge: "Sacred Full Moon",
    icon: "🌕",
    description:
      "Marks the first sermon of the Buddha. Temples across the southern coast hold special pirith chanting ceremonies.",
    location: "Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&q=80",
  },
  {
    id: "kandy-esala-perahera-2026",
    slug: "kandy-esala-perahera",
    title: "Kandy Esala Perahera",
    date: "July 28 – August 7, 2026",
    eventDate: "2026-07-28",
    endDate: "2026-08-07",
    category: "CULTURE",
    badge: "Grand Asian Pageant",
    icon: "🕯️",
    description:
      "Asia's most spectacular pageant — adorned tusker elephants, hundreds of traditional drummers, and whip crackers parading for 10 nights.",
    location: "Temple of the Sacred Tooth, Kandy",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
  },
  {
    id: "minneriya-gathering-2026",
    slug: "minneriya-elephant-gathering",
    title: "Minneriya Wild Elephant Gathering",
    date: "August 10 – 25, 2026",
    eventDate: "2026-08-10",
    endDate: "2026-08-25",
    category: "WILDLIFE",
    badge: "Peak Wildlife Migration",
    icon: "🐘",
    description:
      "Up to 300+ wild elephants congregate around the shores of Minneriya reservoir, creating an awe-inspiring wildlife experience.",
    location: "Minneriya National Park",
    imageUrl: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=u3O7F1eM7cM",
  },
  {
    id: "deepavali-2026",
    slug: "deepavali",
    title: "Deepavali (Festival of Lights)",
    date: "November 8, 2026",
    eventDate: "2026-11-08",
    category: "FESTIVAL",
    badge: "Festival of Lights",
    icon: "🪔",
    description:
      "The victory of light over darkness. Temples and homes shine with clay lamps, festive rangoli, and colorful fireworks.",
    location: "Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
  },
  {
    id: "christmas-2026",
    slug: "christmas",
    title: "Christmas Day",
    date: "December 25, 2026",
    eventDate: "2026-12-25",
    category: "HOLIDAY",
    badge: "Public Holiday",
    icon: "🎄",
    description:
      "Warm tropical festive celebrations, midnight choral services in historic colonial churches, and oceanfront dining.",
    location: "Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&q=80",
  },
];

export default function EventsCalendarPage() {
  const [events, setEvents] = useState<EventItem[]>(SPECIAL_EVENTS);
  const [selectedMonth, setSelectedMonth] = useState<number>(0); // 0 = Jan 2026
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const scrollTabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsPlayingVideo(false);
  }, [selectedEvent]);

  const year = 2026;

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchActiveEvents();
        if (data && data.length > 0) {
          // Merge API data with dates
          const merged = [...SPECIAL_EVENTS];
          data.forEach((apiEvt) => {
            const index = merged.findIndex(
              (m) => m.slug === apiEvt.slug || m.title.toLowerCase() === apiEvt.title.toLowerCase()
            );
            if (index >= 0) {
              merged[index] = {
                ...merged[index],
                ...apiEvt,
                eventDate: apiEvt.eventDate || merged[index].eventDate,
                endDate: apiEvt.endDate || merged[index].endDate,
              };
            } else {
              merged.push(apiEvt);
            }
          });
          setEvents(merged);
        }
      } catch (err) {
        console.warn("Using offline event dates:", err);
      }
    }
    load();
  }, []);

  const daysInMonth = useMemo(() => {
    return new Date(year, selectedMonth + 1, 0).getDate();
  }, [year, selectedMonth]);

  const firstDayOfWeek = useMemo(() => {
    return new Date(year, selectedMonth, 1).getDay(); // 0 = Sun
  }, [year, selectedMonth]);

  // Map events to day numbers in the selected month
  const monthDayEventsMap = useMemo(() => {
    const map = new Map<number, EventItem[]>();
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(selectedMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const dayMatches = events.filter((e) => {
        if (e.eventDate) {
          if (e.endDate && e.endDate !== e.eventDate) {
            return dateStr >= e.eventDate && dateStr <= e.endDate;
          }
          return e.eventDate === dateStr;
        }
        const monthName = MONTH_NAMES[selectedMonth].toLowerCase();
        return e.date && e.date.toLowerCase().includes(monthName);
      });
      if (dayMatches.length > 0) {
        map.set(day, dayMatches);
      }
    }
    return map;
  }, [events, year, selectedMonth, daysInMonth]);

  // All events falling in the selected month
  const currentMonthEvents = useMemo(() => {
    const prefix = `${year}-${String(selectedMonth + 1).padStart(2, "0")}`;
    const monthName = MONTH_NAMES[selectedMonth].toLowerCase();
    return events.filter((e) => {
      if (e.eventDate && e.eventDate.startsWith(prefix)) return true;
      if (e.eventDate && e.endDate && e.eventDate <= `${prefix}-31` && e.endDate >= `${prefix}-01`)
        return true;
      return e.date && e.date.toLowerCase().includes(monthName);
    });
  }, [events, selectedMonth, year]);

  // Events filtered by selected day (if any) or all month events
  const displayedEvents = useMemo(() => {
    if (selectedDay !== null) {
      return monthDayEventsMap.get(selectedDay) || [];
    }
    return currentMonthEvents;
  }, [selectedDay, monthDayEventsMap, currentMonthEvents]);

  const scrollTabs = (direction: "left" | "right") => {
    if (scrollTabsRef.current) {
      const scrollAmount = 180;
      scrollTabsRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const videoId = selectedEvent ? getYouTubeVideoId(selectedEvent.youtubeVideoUrl) : null;

  return (
    <div className="min-h-screen bg-white text-[#1A1A2E] font-sans pb-24 pt-24 sm:pt-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* ── Month Navigation Tabs Bar ── */}
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={() => scrollTabs("left")}
            aria-label="Slide months left"
            className="absolute left-1 sm:left-2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center text-gray-700 hover:text-[#1A7A6E] hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={scrollTabsRef}
            className="w-full bg-[#F8FAFC] rounded-2xl md:rounded-full p-1.5 shadow-sm border border-gray-200/90 flex items-center gap-1.5 overflow-x-auto no-scrollbar scrollbar-none [&::-webkit-scrollbar]:hidden scroll-smooth px-11 sm:px-12"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {MONTH_NAMES.map((m, idx) => (
              <button
                key={m}
                onClick={() => {
                  setSelectedMonth(idx);
                  setSelectedDay(null);
                }}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  selectedMonth === idx
                    ? "bg-[#1A7A6E] text-white shadow-md shadow-[#1A7A6E]/20"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-200/60"
                }`}
                style={{ borderRadius: "9999px" }}
              >
                {m} {year}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTabs("right")}
            aria-label="Slide months right"
            className="absolute right-1 sm:right-2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center text-gray-700 hover:text-[#1A7A6E] hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* ── Calendar Card ── */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-4 sm:p-6 lg:p-8">
          {/* Header Controls */}
          <div className="flex items-center justify-between pb-6 mb-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#1A7A6E]/10 text-[#1A7A6E] flex items-center justify-center">
                <CalendarIcon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                  {MONTH_NAMES[selectedMonth]} {year}
                </h2>
                <span className="text-xs text-[#5C6B7A]">
                  {currentMonthEvents.length}{" "}
                  {currentMonthEvents.length === 1 ? "special event" : "special events"} marked this
                  month
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setSelectedMonth((prev) => (prev > 0 ? prev - 1 : 11));
                  setSelectedDay(null);
                }}
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
                title="Previous Month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setSelectedMonth((prev) => (prev < 11 ? prev + 1 : 0));
                  setSelectedDay(null);
                }}
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
                title="Next Month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
            <span className="text-red-500">Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {/* Empty Offset Days */}
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div
                key={`empty-${i}`}
                className="min-h-[70px] sm:min-h-[105px] rounded-2xl bg-gray-50/50 border border-transparent"
              />
            ))}

            {/* Calendar Days */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dayEvents = monthDayEventsMap.get(day) || [];
              const hasEvents = dayEvents.length > 0;
              const isSelected = selectedDay === day;

              return (
                <div
                  key={`day-${day}`}
                  onClick={() => {
                    setSelectedDay(day);
                    if (hasEvents) {
                      setSelectedEvent(dayEvents[0]);
                    }
                  }}
                  className={`min-h-[70px] sm:min-h-[105px] rounded-2xl p-1.5 sm:p-2.5 transition-all duration-200 border flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? "bg-[#1A7A6E]/10 border-[#1A7A6E] shadow-sm ring-2 ring-[#1A7A6E]/30"
                      : hasEvents
                      ? "bg-amber-50/40 border-amber-200/80 hover:border-[#1A7A6E] hover:bg-white hover:shadow-md"
                      : "bg-white border-gray-100 hover:border-gray-300 hover:bg-gray-50/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs sm:text-sm font-bold ${
                        isSelected
                          ? "text-[#1A7A6E] font-black"
                          : hasEvents
                          ? "text-[#1A1A2E]"
                          : "text-gray-500"
                      }`}
                    >
                      {day}
                    </span>

                    {hasEvents && (
                      <span className="w-2 h-2 rounded-full bg-[#FF6500] sm:hidden" />
                    )}
                  </div>

                  {/* Attached Event Pills on Day Cells */}
                  <div className="space-y-1 my-1">
                    {dayEvents.slice(0, 2).map((evt) => (
                      <div
                        key={evt.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDay(day);
                          setSelectedEvent(evt);
                        }}
                        className="hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded-lg text-[10px] font-semibold truncate bg-white border border-gray-200/90 text-[#1A1A2E] shadow-xs hover:border-[#1A7A6E] hover:text-[#1A7A6E] transition-colors"
                        title={evt.title}
                      >
                        <span className="shrink-0">{evt.icon}</span>
                        <span className="truncate">{evt.title}</span>
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <span className="hidden sm:block text-[9px] text-gray-500 font-bold pl-1">
                        +{dayEvents.length - 2} more
                      </span>
                    )}
                  </div>

                  {hasEvents && (
                    <div className="text-[10px] text-[#1A7A6E] font-semibold text-right hidden sm:block">
                      View Event
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Attached Special Events List ── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg sm:text-xl font-black text-[#1A1A2E] tracking-tight">
                {selectedDay !== null
                  ? `Events on ${MONTH_NAMES[selectedMonth]} ${selectedDay}, ${year}`
                  : `Special Events in ${MONTH_NAMES[selectedMonth]} ${year}`}
              </h3>
              <p className="text-xs text-[#5C6B7A]">
                {selectedDay !== null
                  ? "Click on any event to view full details"
                  : "Attached sacred pageants, full moon Poyas, and celebrations"}
              </p>
            </div>

            {selectedDay !== null && (
              <button
                onClick={() => setSelectedDay(null)}
                className="text-xs font-semibold text-[#1A7A6E] hover:underline cursor-pointer"
              >
                Show all {MONTH_NAMES[selectedMonth]} events
              </button>
            )}
          </div>

          {displayedEvents.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center">
              <Sparkles className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-600">
                {selectedDay !== null
                  ? `No special events scheduled on ${MONTH_NAMES[selectedMonth]} ${selectedDay}.`
                  : `No special events listed for ${MONTH_NAMES[selectedMonth]} ${year}.`}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedEvents.map((evt, idx) => (
                <motion.div
                  key={evt.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ duration: 0.4, delay: (idx % 6) * 0.07 }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedEvent(evt)}
                  className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-[#1A7A6E] transition-all p-5 flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-3xl">{evt.icon}</span>
                        <div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#1A7A6E] border border-emerald-200">
                            {evt.badge || evt.category || "Special Event"}
                          </span>
                          <h4 className="text-base font-bold text-[#1A1A2E] group-hover:text-[#1A7A6E] transition-colors mt-0.5 leading-snug">
                            {evt.title}
                          </h4>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#5C6B7A] mb-3">
                      <CalendarIcon className="w-3.5 h-3.5 text-[#FF6500] shrink-0" />
                      <span className="font-semibold text-[#1A1A2E]">{evt.date}</span>
                    </div>

                    <p className="text-xs text-[#5C6B7A] leading-relaxed line-clamp-2 mb-4">
                      {evt.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1 text-[#5C6B7A] truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                      <span className="truncate">{evt.location}</span>
                    </span>

                    <span className="font-bold text-[#1A7A6E] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform shrink-0">
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Event Detail Modal with Framer Motion ── */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#1A1A2E] rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-gray-200"
            >
              {/* Header Image / Video */}
              <div className="relative h-56 sm:h-64 w-full bg-stone-900 overflow-hidden">
                {isPlayingVideo && videoId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                    title={selectedEvent.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : selectedEvent.imageUrl ? (
                  <div className="relative w-full h-full">
                    <img
                      src={selectedEvent.imageUrl}
                      alt={selectedEvent.title}
                      className="w-full h-full object-cover"
                    />
                    {videoId && (
                      <button
                        onClick={() => setIsPlayingVideo(true)}
                        className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#FF6500] hover:bg-[#e05800] text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110 cursor-pointer"
                        title="Watch Festival Video"
                      >
                        <Play className="w-6 h-6 fill-white ml-1" />
                      </button>
                    )}
                  </div>
                ) : videoId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                    title={selectedEvent.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100 text-6xl">
                    {selectedEvent.icon}
                  </div>
                )}

                <button
                  onClick={() => setSelectedEvent(null)}
                  className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-8 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-4xl shrink-0">{selectedEvent.icon}</span>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
                        {selectedEvent.date}
                      </span>
                      <span className="text-xs text-[#5C6B7A] flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#1A7A6E]" />
                        {selectedEvent.location}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                      {selectedEvent.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
                  {selectedEvent.description}
                </p>

                {selectedEvent.details && (
                  <div className="bg-[#F8FAFC] p-3.5 rounded-2xl border border-gray-200 text-xs text-[#5C6B7A]">
                    <strong className="text-[#1A1A2E] block mb-1">Event Note:</strong>
                    {selectedEvent.details}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between pt-4 border-t border-gray-100 gap-2.5 sm:gap-3">
                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-full text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer text-center"
                    style={{ borderRadius: "9999px" }}
                  >
                    Close
                  </button>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <motion.a
                      whileTap={{ scale: 0.97 }}
                      whileHover={{ scale: 1.02 }}
                      href={`https://wa.me/94706459413?text=Hi%20Ominiyet%20Tours!%20I'd%20like%20to%20inquire%20about%20booking%20and%20arrangements%20for%20${encodeURIComponent(
                        selectedEvent.title
                      )}%20(${encodeURIComponent(selectedEvent.date)}).`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#FF6500] hover:bg-[#e05800] text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap text-center"
                      style={{ borderRadius: "9999px" }}
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Book on WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
