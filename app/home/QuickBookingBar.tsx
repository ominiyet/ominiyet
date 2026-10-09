"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Calendar,
  Clock,
  Users,
  Search,
  Compass,
  Car,
  Palmtree,
  Plane,
  ChevronDown,
  Plus,
  Minus,
  Sparkles,
  Check,
  X,
  ArrowRight,
} from "lucide-react";

type TabType = "packages" | "vehicles" | "activities" | "transfers";

const stats = [
  { value: "2,400+", label: "Happy Travellers" },
  { value: "18+", label: "Tour Packages" },
  { value: "12", label: "Premium Vehicles" },
  { value: "4.9 ★", label: "Google Rating" },
  { value: "40+", label: "Countries Served" },
  { value: "10 Yrs", label: "Island Expertise" },
];

const popularDestinations = [
  { id: "all", name: "All Destinations", desc: "Explore entire Sri Lanka", badge: "Island-wide" },
  { id: "sigiriya", name: "Sigiriya & Cultural Triangle", desc: "Ancient rock fortress, Dambulla & ruins", badge: "Most Popular" },
  { id: "ella", name: "Ella & Highlands", desc: "Nine Arch Bridge, tea hills & hiking", badge: "Trending" },
  { id: "kandy", name: "Kandy — Hill Capital", desc: "Temple of the Tooth & royal botanical garden", badge: "UNESCO" },
  { id: "galle", name: "Galle & South Coast", desc: "Historic Dutch Fort, golden beaches & surf", badge: "Heritage" },
  { id: "nuwara-eliya", name: "Nuwara Eliya", desc: "Little England, tea estates & misty hills", badge: "Scenic" },
  { id: "mirissa", name: "Mirissa & Weligama", desc: "Whale watching, surfing & sunset beaches", badge: "Beaches" },
  { id: "yala", name: "Yala National Park", desc: "Leopard safaris, wild elephants & birds", badge: "Wildlife" },
  { id: "colombo", name: "Colombo & Negombo", desc: "Cosmopolitan capital, dining & airport hub" },
];

export default function QuickBookingBar() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>("packages");

  // Tour packages state
  const [destination, setDestination] = useState("All Destinations");
  const [isDestOpen, setIsDestOpen] = useState(false);
  const [destSearch, setDestSearch] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [duration, setDuration] = useState("Any Duration");

  // Guests & Occupancy state
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [isGuestsOpen, setIsGuestsOpen] = useState(false);

  // Vehicle hire state
  const [pickupLocation, setPickupLocation] = useState("Colombo Airport (CMB)");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [vehicleType, setVehicleType] = useState("All Vehicles");

  // Day activities state
  const [activityCategory, setActivityCategory] = useState("All Activities");
  const [activityDate, setActivityDate] = useState("");
  const [activityLocation, setActivityLocation] = useState("Any Region");
  const [actGuests, setActGuests] = useState(2);
  const [isActGuestsOpen, setIsActGuestsOpen] = useState(false);

  // Airport transfer state
  const [transferType, setTransferType] = useState("Airport to Hotel");
  const [flightDate, setFlightDate] = useState("");
  const [hotelDestination, setHotelDestination] = useState("Colombo / Negombo");
  const [passengers, setPassengers] = useState(2);

  // Refs for click outside
  const destRef = useRef<HTMLDivElement>(null);
  const guestsRef = useRef<HTMLDivElement>(null);
  const actGuestsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (destRef.current && !destRef.current.contains(event.target as Node)) {
        setIsDestOpen(false);
      }
      if (guestsRef.current && !guestsRef.current.contains(event.target as Node)) {
        setIsGuestsOpen(false);
      }
      if (actGuestsRef.current && !actGuestsRef.current.contains(event.target as Node)) {
        setIsActGuestsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredDestinations = popularDestinations.filter(
    (d) =>
      d.name.toLowerCase().includes(destSearch.toLowerCase()) ||
      d.desc.toLowerCase().includes(destSearch.toLowerCase())
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "packages") {
      const params = new URLSearchParams();
      if (destination !== "All Destinations") params.set("destination", destination);
      if (travelDate) params.set("date", travelDate);
      if (duration !== "Any Duration") params.set("duration", duration);
      params.set("adults", adults.toString());
      if (children > 0) params.set("children", children.toString());
      params.set("rooms", rooms.toString());
      router.push(`/packages?${params.toString()}`);
    } else if (activeTab === "vehicles") {
      const params = new URLSearchParams();
      if (pickupLocation) params.set("pickup", pickupLocation);
      if (pickupDate) params.set("pickupDate", pickupDate);
      if (returnDate) params.set("returnDate", returnDate);
      if (vehicleType && vehicleType !== "All Vehicles") params.set("vehicle", vehicleType.toLowerCase());
      router.push(`/vehicles?${params.toString()}`);
    } else if (activeTab === "activities") {
      router.push(`/activities`);
    } else {
      router.push(`/book`);
    }
  };

  return (
    <section className="relative w-full overflow-visible font-sans">
      {/* ── Dark Navy Section (Matching #1A1A2E brand theme) ── */}
      <div className="w-full bg-[#1A1A2E] text-white pt-6 pb-20 sm:pb-24 lg:pb-28 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* ── Stats Bar ── */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-white/10 pb-5">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center justify-center py-2 sm:py-1 px-2.5 text-center ${
                  i % 2 === 0 ? "border-r border-white/10 sm:border-r-0" : ""
                }`}
              >
                <span className="text-xl sm:text-2xl font-bold text-[#FF6500] tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[11px] sm:text-xs text-white/70 font-normal mt-0.5 whitespace-nowrap">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* ── Announcement / CTA Row ── */}
          <div className="relative flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/10">
            {/* Left: Trophy + Award */}
            <div className="flex items-center gap-2.5 text-white">
              <span className="text-2xl leading-none">🏆</span>
              <p className="text-xs sm:text-sm text-white/85">
                <span className="font-semibold text-white">Sri Lanka</span> ranked{" "}
                <span className="text-[#FF6500] font-semibold">#1 destination</span> for 2026
              </p>
            </div>

            {/* Right: Plan Trip CTA Button (Vibrant #FF6500 Accent) */}
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#FF6500] hover:bg-[#E05500] transition-all duration-200 shadow-md shadow-[#FF6500]/25 whitespace-nowrap active:scale-95 group"
            >
              <span>Plan Your 2026 Trip</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Floating Booking.com-Style Search Card ── */}
      <div className="relative z-20 max-w-6xl mx-auto px-3 sm:px-4 -mt-14 sm:-mt-16 lg:-mt-20">
        <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(26,26,46,0.12)] border border-gray-100 p-4 sm:p-5 lg:p-6 transition-all">
          {/* ── Tabs Header ── */}
          <div className="flex items-center gap-2 sm:gap-6 border-b border-gray-200 overflow-x-auto scrollbar-hide pb-0">
            {/* Tab 1: Tour Packages */}
            <button
              type="button"
              onClick={() => setActiveTab("packages")}
              className={`flex items-center gap-2 pb-3.5 px-1 text-xs sm:text-sm font-semibold transition-all relative whitespace-nowrap cursor-pointer ${
                activeTab === "packages"
                  ? "text-[#FF6500] border-b-2 border-[#FF6500] -mb-px"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <Compass className="w-4 h-4 text-[#FF6500]" />
              <span>Tour Packages</span>
            </button>

            {/* Tab 2: Vehicle Hire */}
            <button
              type="button"
              onClick={() => setActiveTab("vehicles")}
              className={`flex items-center gap-2 pb-3.5 px-1 text-xs sm:text-sm font-semibold transition-all relative whitespace-nowrap cursor-pointer ${
                activeTab === "vehicles"
                  ? "text-[#FF6500] border-b-2 border-[#FF6500] -mb-px"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <Car className="w-4 h-4 text-rose-500" />
              <span>Vehicle Hire</span>
            </button>

            {/* Tab 3: Day Activities */}
            <button
              type="button"
              onClick={() => setActiveTab("activities")}
              className={`flex items-center gap-2 pb-3.5 px-1 text-xs sm:text-sm font-semibold transition-all relative whitespace-nowrap cursor-pointer ${
                activeTab === "activities"
                  ? "text-[#FF6500] border-b-2 border-[#FF6500] -mb-px"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <Palmtree className="w-4 h-4 text-amber-500" />
              <span>Day Activities</span>
            </button>

            {/* Tab 4: Airport Transfer */}
            <button
              type="button"
              onClick={() => setActiveTab("transfers")}
              className={`flex items-center gap-2 pb-3.5 px-1 text-xs sm:text-sm font-semibold transition-all relative whitespace-nowrap cursor-pointer ${
                activeTab === "transfers"
                  ? "text-[#FF6500] border-b-2 border-[#FF6500] -mb-px"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <Plane className="w-4 h-4 text-sky-500" />
              <span>Airport Transfer</span>
            </button>
          </div>

          {/* ── Form Body: Fluid, Perfectly Proportioned Search Bar ── */}
          <form onSubmit={handleSearch} className="pt-4">
            {/* ── TOUR PACKAGES FORM ── */}
            {activeTab === "packages" && (
              <div className="rounded-2xl border-2 border-[#FF6500] bg-white shadow-md overflow-visible">
                <div className="flex flex-col lg:flex-row items-stretch divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                  {/* Field 1: Destination Selector */}
                  <div
                    ref={destRef}
                    className="relative flex-[1.4] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => setIsDestOpen(!isDestOpen)}
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <MapPin className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Destination
                      </span>
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {destination}
                      </p>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${isDestOpen ? "rotate-180 text-[#FF6500]" : ""}`} />

                    {/* Rich Destination Popover Dropdown */}
                    {isDestOpen && (
                      <div
                        className="absolute left-0 top-[calc(100%+8px)] w-full sm:w-96 bg-white rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.16)] border border-gray-100 p-3 z-50 text-gray-900 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="mb-2 pb-2 border-b border-gray-100 flex items-center gap-2 px-2 bg-gray-50 rounded-lg py-1.5">
                          <Search className="w-4 h-4 text-gray-400 shrink-0" />
                          <input
                            type="text"
                            placeholder="Search destination, region..."
                            value={destSearch}
                            onChange={(e) => setDestSearch(e.target.value)}
                            className="w-full text-xs outline-none bg-transparent text-gray-800 placeholder:text-gray-400"
                            autoFocus
                          />
                          {destSearch && (
                            <button
                              type="button"
                              onClick={() => setDestSearch("")}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        <div className="max-h-64 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
                          {filteredDestinations.map((d) => (
                            <button
                              key={d.id}
                              type="button"
                              onClick={() => {
                                setDestination(d.name);
                                setIsDestOpen(false);
                              }}
                              className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                                destination === d.name
                                  ? "bg-orange-50 text-[#FF6500] font-semibold"
                                  : "hover:bg-gray-50 text-gray-700"
                              }`}
                            >
                              <div className="flex items-start gap-2.5 min-w-0 pr-2">
                                <MapPin className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${destination === d.name ? "text-[#FF6500]" : "text-gray-400"}`} />
                                <div className="min-w-0">
                                  <span className="font-semibold block truncate">{d.name}</span>
                                  <span className="text-[11px] text-gray-500 font-normal truncate block">{d.desc}</span>
                                </div>
                              </div>
                              {d.badge && (
                                <span className="shrink-0 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
                                  {d.badge}
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Field 2: Travel Date */}
                  <div className="flex-1 min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors group">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <Calendar className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Travel Date
                      </span>
                      <input
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="w-full text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Field 3: Duration */}
                  <div className="flex-[0.9] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors group">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <Clock className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Duration
                      </span>
                      <select
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        className="w-full text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer truncate"
                      >
                        <option value="Any Duration">Any Duration</option>
                        <option value="1-3 Days">1 - 3 Days</option>
                        <option value="4-7 Days">4 - 7 Days</option>
                        <option value="8-14 Days">8 - 14 Days</option>
                        <option value="15+ Days">15+ Days</option>
                      </select>
                    </div>
                  </div>

                  {/* Field 4: Guests & Occupancy (Booking.com style interactive stepper popover) */}
                  <div
                    ref={guestsRef}
                    className="relative flex-1 min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors group"
                    onClick={() => setIsGuestsOpen(!isGuestsOpen)}
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500] group-hover:scale-105 transition-transform">
                      <Users className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Travellers
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-gray-900 truncate">
                        {adults} {adults === 1 ? "adult" : "adults"}
                        {children > 0 ? `, ${children} child` : ""} · {rooms} {rooms === 1 ? "room" : "rooms"}
                      </p>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${isGuestsOpen ? "rotate-180 text-[#FF6500]" : ""}`} />

                    {/* Booking.com Style Stepper Popup */}
                    {isGuestsOpen && (
                      <div
                        className="absolute right-0 top-[calc(100%+8px)] w-full sm:w-80 bg-white rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.16)] border border-gray-100 p-4 z-50 text-gray-900 space-y-4 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider pb-1 border-b border-gray-100">
                          Rooms & Guests
                        </p>

                        {/* Adults Stepper */}
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-semibold text-gray-800">Adults</p>
                            <p className="text-[11px] text-gray-500">Ages 18 or above</p>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setAdults(Math.max(1, adults - 1))}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all disabled:opacity-40"
                              disabled={adults <= 1}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-5 text-center text-sm font-bold text-gray-900">
                              {adults}
                            </span>
                            <button
                              type="button"
                              onClick={() => setAdults(adults + 1)}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Children Stepper */}
                        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                          <div>
                            <p className="text-sm font-semibold text-gray-800">Children</p>
                            <p className="text-[11px] text-gray-500">Ages 0 – 17</p>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setChildren(Math.max(0, children - 1))}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all disabled:opacity-40"
                              disabled={children <= 0}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-5 text-center text-sm font-bold text-gray-900">
                              {children}
                            </span>
                            <button
                              type="button"
                              onClick={() => setChildren(children + 1)}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Rooms Stepper */}
                        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                          <div>
                            <p className="text-sm font-semibold text-gray-800">Rooms</p>
                            <p className="text-[11px] text-gray-500">Number of rooms</p>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setRooms(Math.max(1, rooms - 1))}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all disabled:opacity-40"
                              disabled={rooms <= 1}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-5 text-center text-sm font-bold text-gray-900">
                              {rooms}
                            </span>
                            <button
                              type="button"
                              onClick={() => setRooms(rooms + 1)}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50 font-bold transition-all"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setIsGuestsOpen(false)}
                          className="w-full mt-2 py-2 rounded-lg bg-[#FF6500] hover:bg-[#E05500] text-white text-xs font-semibold shadow-md transition-all active:scale-95"
                        >
                          Done
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Field 5: Action Search Button */}
                  <div className="p-2 flex items-center justify-center shrink-0">
                    <button
                      type="submit"
                      className="w-full lg:w-auto h-full min-h-[48px] px-8 flex items-center justify-center gap-2 bg-[#1A1A2E] hover:bg-[#FF6500] text-white font-bold rounded-xl text-sm transition-all duration-200 cursor-pointer shadow-md active:scale-95 group"
                    >
                      <Search className="w-4 h-4 text-[#FF6500] group-hover:text-white group-hover:scale-110 transition-all" />
                      <span>Search</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── VEHICLE HIRE FORM ── */}
            {activeTab === "vehicles" && (
              <div className="rounded-2xl border-2 border-[#FF6500] bg-white shadow-md overflow-visible">
                <div className="flex flex-col lg:flex-row items-stretch divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                  <div className="flex-[1.2] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500]">
                      <MapPin className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Pick-up Location
                      </span>
                      <select
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="w-full text-xs sm:text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer"
                      >
                        <option value="Colombo Airport (CMB)">Bandaranaike Intl Airport (CMB)</option>
                        <option value="Colombo City">Colombo City</option>
                        <option value="Negombo">Negombo</option>
                        <option value="Kandy">Kandy</option>
                        <option value="Galle">Galle</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500]">
                      <Calendar className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Pick-up Date
                      </span>
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full text-xs sm:text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500]">
                      <Calendar className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Return Date
                      </span>
                      <input
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="w-full text-xs sm:text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="flex-[1.1] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500]">
                      <Car className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Vehicle Type
                      </span>
                      <select
                        value={vehicleType}
                        onChange={(e) => setVehicleType(e.target.value)}
                        className="w-full text-xs sm:text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer"
                      >
                        <option value="All Vehicles">All Vehicles</option>
                        <option value="Sedan">Sedan (Prius / Axio)</option>
                        <option value="SUV">Luxury SUV (Prado / Harrier)</option>
                        <option value="Van">Van (KDH High-Roof)</option>
                        <option value="Mini Coach">Mini Coach (22-29 Seats)</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-2 flex items-center justify-center shrink-0">
                    <button
                      type="submit"
                      className="w-full lg:w-auto h-full min-h-[48px] px-8 flex items-center justify-center gap-2 bg-[#1A1A2E] hover:bg-[#FF6500] text-white font-bold rounded-xl text-sm transition-all duration-200 cursor-pointer shadow-md active:scale-95 group"
                    >
                      <Search className="w-4 h-4 text-[#FF6500] group-hover:text-white group-hover:scale-110 transition-all" />
                      <span>Find Vehicles</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── DAY ACTIVITIES FORM ── */}
            {activeTab === "activities" && (
              <div className="rounded-2xl border-2 border-[#FF6500] bg-white shadow-md overflow-visible">
                <div className="flex flex-col lg:flex-row items-stretch divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                  <div className="flex-[1.3] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500]">
                      <Palmtree className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Activity Type
                      </span>
                      <select
                        value={activityCategory}
                        onChange={(e) => setActivityCategory(e.target.value)}
                        className="w-full text-xs sm:text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer"
                      >
                        <option value="All Activities">All Activities</option>
                        <option value="Wildlife Safari">Wildlife Safari (Yala / Wilpattu)</option>
                        <option value="Whale Watching">Whale Watching (Mirissa)</option>
                        <option value="Tea Factory Tour">Tea Factory & Tasting</option>
                        <option value="Surfing & Watersports">Surfing & Watersports</option>
                        <option value="Scenic Train Ride">Kandy to Ella Train</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500]">
                      <Calendar className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Date
                      </span>
                      <input
                        type="date"
                        value={activityDate}
                        onChange={(e) => setActivityDate(e.target.value)}
                        className="w-full text-xs sm:text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500]">
                      <MapPin className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Region
                      </span>
                      <select
                        value={activityLocation}
                        onChange={(e) => setActivityLocation(e.target.value)}
                        className="w-full text-xs sm:text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer"
                      >
                        <option value="Any Region">Any Region</option>
                        <option value="South Coast">South Coast (Galle / Mirissa)</option>
                        <option value="Central Highlands">Highlands (Ella / Nuwara Eliya)</option>
                        <option value="Cultural Triangle">Cultural Triangle (Sigiriya)</option>
                        <option value="Wild Safaris">National Parks (Yala / Udawalawe)</option>
                      </select>
                    </div>
                  </div>

                  <div
                    ref={actGuestsRef}
                    className="relative flex-[0.9] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 cursor-pointer hover:bg-orange-50/30 transition-colors"
                    onClick={() => setIsActGuestsOpen(!isActGuestsOpen)}
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500]">
                      <Users className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Participants
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-gray-900 truncate">
                        {actGuests} {actGuests === 1 ? "Person" : "Persons"}
                      </p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />

                    {isActGuestsOpen && (
                      <div
                        className="absolute right-0 top-[calc(100%+8px)] w-56 bg-white rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.16)] border border-gray-100 p-4 z-50 text-gray-900 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <p className="text-xs font-semibold text-gray-700 mb-2">Select Guests</p>
                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setActGuests(Math.max(1, actGuests - 1))}
                            className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center font-bold text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500]"
                          >
                            -
                          </button>
                          <span className="font-bold text-sm">{actGuests}</span>
                          <button
                            type="button"
                            onClick={() => setActGuests(actGuests + 1)}
                            className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center font-bold text-gray-600 hover:border-[#FF6500] hover:text-[#FF6500]"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsActGuestsOpen(false)}
                          className="w-full mt-3 py-1.5 bg-[#FF6500] hover:bg-[#E05500] text-white text-xs font-semibold rounded-lg"
                        >
                          Done
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="p-2 flex items-center justify-center shrink-0">
                    <button
                      type="submit"
                      className="w-full lg:w-auto h-full min-h-[48px] px-8 flex items-center justify-center gap-2 bg-[#1A1A2E] hover:bg-[#FF6500] text-white font-bold rounded-xl text-sm transition-all duration-200 cursor-pointer shadow-md active:scale-95 group"
                    >
                      <Search className="w-4 h-4 text-[#FF6500] group-hover:text-white group-hover:scale-110 transition-all" />
                      <span>Explore</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── AIRPORT TRANSFER FORM ── */}
            {activeTab === "transfers" && (
              <div className="rounded-2xl border-2 border-[#FF6500] bg-white shadow-md overflow-visible">
                <div className="flex flex-col lg:flex-row items-stretch divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                  <div className="flex-[1.2] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500]">
                      <Plane className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Direction
                      </span>
                      <select
                        value={transferType}
                        onChange={(e) => setTransferType(e.target.value)}
                        className="w-full text-xs sm:text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer"
                      >
                        <option value="Airport to Hotel">Airport (CMB) → Hotel</option>
                        <option value="Hotel to Airport">Hotel → Airport (CMB)</option>
                        <option value="Inter-Hotel">Inter-Hotel Transfer</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500]">
                      <Calendar className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Date & Time
                      </span>
                      <input
                        type="date"
                        value={flightDate}
                        onChange={(e) => setFlightDate(e.target.value)}
                        className="w-full text-xs sm:text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="flex-[1.3] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500]">
                      <MapPin className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Destination Hotel
                      </span>
                      <select
                        value={hotelDestination}
                        onChange={(e) => setHotelDestination(e.target.value)}
                        className="w-full text-xs sm:text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer"
                      >
                        <option value="Colombo / Negombo">Colombo / Negombo</option>
                        <option value="Kandy">Kandy</option>
                        <option value="Galle / Unawatuna">Galle / Unawatuna / Mirissa</option>
                        <option value="Bentota">Bentota / Beruwala</option>
                        <option value="Sigiriya / Dambulla">Sigiriya / Dambulla</option>
                        <option value="Ella / Nuwara Eliya">Ella / Nuwara Eliya</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex-[0.9] min-w-0 p-3 sm:p-3.5 flex items-center gap-3 hover:bg-orange-50/30 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 text-[#FF6500]">
                      <Users className="w-5 h-5 text-[#FF6500]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        Passengers
                      </span>
                      <select
                        value={passengers}
                        onChange={(e) => setPassengers(Number(e.target.value))}
                        className="w-full text-xs sm:text-sm font-semibold text-gray-900 bg-transparent outline-none cursor-pointer"
                      >
                        <option value="1">1 Person</option>
                        <option value="2">2 Persons</option>
                        <option value="3">3-4 Persons</option>
                        <option value="5">5-8 Persons</option>
                        <option value="10">9+ Persons</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-2 flex items-center justify-center shrink-0">
                    <button
                      type="submit"
                      className="w-full lg:w-auto h-full min-h-[48px] px-8 flex items-center justify-center gap-2 bg-[#1A1A2E] hover:bg-[#FF6500] text-white font-bold rounded-xl text-sm transition-all duration-200 cursor-pointer shadow-md active:scale-95 group"
                    >
                      <Search className="w-4 h-4 text-[#FF6500] group-hover:text-white group-hover:scale-110 transition-all" />
                      <span>Book Transfer</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* ── Surface section below card for smooth spacing ── */}
      <div className="w-full bg-[#F7F3ED] pt-12 pb-8" />
    </section>
  );
}
