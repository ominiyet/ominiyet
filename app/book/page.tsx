"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  Users,
  Car,
  Compass,
  Plane,
  Home,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  PhoneCall,
  Send,
  ArrowRight,
  MessageSquare,
  AlertCircle,
} from "lucide-react";
import { fetchActivePackages } from "@/lib/packageData";

type ServiceType = "package" | "vehicle" | "activity" | "transfer" | "villa";

function BookingForm() {
  const searchParams = useSearchParams();

  // URL pre-fills
  const initialPackage = searchParams.get("package") || "";
  const initialVehicle = searchParams.get("vehicle") || "";
  const initialActivity = searchParams.get("activity") || "";
  const initialTransfer = searchParams.get("transfer") || "";
  const initialSpot = searchParams.get("spot") || "";

  const [serviceType, setServiceType] = useState<ServiceType>(() => {
    if (initialPackage) return "package";
    if (initialVehicle) return "vehicle";
    if (initialActivity) return "activity";
    if (initialTransfer) return "transfer";
    return "package";
  });

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [arrivalDate, setArrivalDate] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [selectedItem, setSelectedItem] = useState(() => {
    if (initialPackage) return initialPackage;
    if (initialVehicle) return initialVehicle;
    if (initialActivity) return initialActivity;
    if (initialTransfer) return initialTransfer;
    return "cultural-triangle";
  });
  const [hotelStandard, setHotelStandard] = useState("boutique-4star");
  const [specialRequests, setSpecialRequests] = useState(() => {
    if (initialSpot) return `Interested in visiting trending spot: ${initialSpot}`;
    return "";
  });
  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [dynamicPackages, setDynamicPackages] = useState<{ id: string; title: string; price: string }[]>([]);
  const [dynamicVehicles, setDynamicVehicles] = useState<{ id: string; name: string; dailyRate: number }[]>([]);
  const [dynamicTransfers, setDynamicTransfers] = useState<{ id: string; destination: string; sedanPrice: number; vanPrice: number }[]>([]);

  useEffect(() => {
    async function loadDynamicOptions() {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";
      try {
        const pkgs = await fetchActivePackages();
        if (pkgs && pkgs.length > 0) {
          setDynamicPackages(pkgs.map((p) => ({ id: p.slug || p.id, title: p.title, price: p.price })));
        }
      } catch (e) {
        // fallback
      }
      try {
        const resV = await fetch(`${apiBase}/api/v1/public/vehicles`, { cache: "no-store" });
        if (resV.ok) {
          const json = await resV.json();
          if (json.success && Array.isArray(json.data) && json.data.length > 0) {
            setDynamicVehicles(json.data.map((v: any) => ({ id: v.slug || v.id, name: v.name, dailyRate: v.dailyRateUsd })));
          }
        }
      } catch (e) {
        // fallback
      }
      try {
        const resT = await fetch(`${apiBase}/api/v1/public/airport-transfers`, { cache: "no-store" });
        if (resT.ok) {
          const json = await resT.json();
          if (json.success && Array.isArray(json.data) && json.data.length > 0) {
            setDynamicTransfers(json.data.map((t: any) => ({
              id: t.destination,
              destination: t.destination,
              sedanPrice: t.sedanPriceUsd,
              vanPrice: t.vanPriceUsd,
            })));
          }
        }
      } catch (e) {
        // fallback
      }
    }
    loadDynamicOptions();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    let refCode = "OMN-V-" + Math.floor(100000 + Math.random() * 900000);

    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";
      const totalGuests = (parseInt(adults) || 2) + (parseInt(children) || 0);

      const res = await fetch(`${apiBase}/api/v1/public/vehicle-bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          country,
          serviceType: serviceType === "transfer" ? "AIRPORT_TRANSFER" : "DAILY_RENTAL",
          vehicleName: selectedItem || (serviceType === "vehicle" ? "Chauffeur Vehicle" : "Tour Booking"),
          vehicleSlug: selectedItem,
          pickupLocation: "Bandaranaike Intl Airport (CMB)",
          dropoffLocation: "Ominiyet Villa / Island Tour",
          pickupDate: arrivalDate || new Date().toISOString().split("T")[0],
          returnDate: departureDate || arrivalDate || new Date().toISOString().split("T")[0],
          rentalDays: 1,
          passengersCount: totalGuests,
          withChauffeur: true,
          specialRequests: `Service: ${serviceType}. Option: ${selectedItem}. Hotel Standard: ${hotelStandard}. Notes: ${specialRequests || "None"}`,
        }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data?.bookingRef) {
          refCode = json.data.bookingRef;
        }
      }
    } catch (err) {
      console.warn("API booking submission failed, falling back to local ref:", err);
    } finally {
      setBookingRef(refCode);
      setSubmitted(true);
      setIsSubmitting(false);
    }
  };

  const getWhatsAppMessage = () => {
    const text = `*New Booking Request [${bookingRef || "PENDING"}]*
- *Service:* ${serviceType.toUpperCase()}
- *Selected Option:* ${selectedItem}
- *Guest Name:* ${fullName}
- *Contact:* ${phone} (${email})
- *Country:* ${country}
- *Travel Dates:* ${arrivalDate} to ${departureDate}
- *Party:* ${adults} Adults, ${children} Children
- *Hotel Preference:* ${hotelStandard}
- *Special Requests:* ${specialRequests || "None"}`;

    return encodeURIComponent(text);
  };

  return (
    <div className="max-w-[1100px] mx-auto">
      {submitted ? (
        <div className="bg-white rounded-3xl border border-[#D4DDE5] p-8 sm:p-14 text-center shadow-xl">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="text-[#FF6500] text-xs font-bold uppercase tracking-widest block mb-2">
            Inquiry Successfully Received
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-[#1A1A2E] mb-4">
            Ayubowan, {fullName}!
          </h2>
          <p className="text-sm sm:text-base text-[#5C6B7A] max-w-xl mx-auto leading-relaxed mb-6">
            Your booking inquiry has been logged with reference number{" "}
            <strong className="text-[#1A1A2E]">{bookingRef}</strong>. Our resident travel specialist in Unawatuna is reviewing your dates and will send your confirmed itinerary & quote within 2 hours.
          </p>

          <div className="bg-[#FAF8F5] max-w-md mx-auto p-5 rounded-2xl border border-[#D4DDE5] text-left text-xs space-y-2 mb-8">
            <div className="flex justify-between">
              <span className="text-[#5C6B7A]">Service:</span>
              <strong className="text-[#1A1A2E] capitalize">{serviceType} ({selectedItem})</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C6B7A]">Dates:</span>
              <strong className="text-[#1A1A2E]">{arrivalDate || "Dates to be confirmed"}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C6B7A]">Guests:</span>
              <strong className="text-[#1A1A2E]">{adults} Adults, {children} Children</strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`https://wa.me/94714911257?text=${getWhatsAppMessage()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm shadow-lg shadow-[#25D366]/30 transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Speed up on WhatsApp (+94 71 491 1257)</span>
            </a>

            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-3.5 rounded-xl border border-[#D4DDE5] text-[#1A1A2E] hover:bg-[#F7F3ED] font-semibold text-sm transition-colors"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl border border-[#D4DDE5] p-6 sm:p-10 shadow-lg space-y-8"
        >
          {/* Step 1: Service Type Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6B7A] mb-3">
              Step 1: What would you like to book?
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <button
                type="button"
                onClick={() => {
                  setServiceType("package");
                  setSelectedItem("cultural-triangle");
                }}
                className={`p-3.5 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                  serviceType === "package"
                    ? "border-[#FF6500] bg-[#FF6500]/5 text-[#FF6500] font-bold shadow-xs"
                    : "border-[#D4DDE5] text-[#5C6B7A] hover:border-stone-400"
                }`}
              >
                <Compass className="w-5 h-5" />
                <span className="text-xs">Tour Package</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setServiceType("vehicle");
                  setSelectedItem("suv");
                }}
                className={`p-3.5 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                  serviceType === "vehicle"
                    ? "border-[#FF6500] bg-[#FF6500]/5 text-[#FF6500] font-bold shadow-xs"
                    : "border-[#D4DDE5] text-[#5C6B7A] hover:border-stone-400"
                }`}
              >
                <Car className="w-5 h-5" />
                <span className="text-xs">Chauffeur Hire</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setServiceType("activity");
                  setSelectedItem("yala-safari");
                }}
                className={`p-3.5 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                  serviceType === "activity"
                    ? "border-[#FF6500] bg-[#FF6500]/5 text-[#FF6500] font-bold shadow-xs"
                    : "border-[#D4DDE5] text-[#5C6B7A] hover:border-stone-400"
                }`}
              >
                <Sparkles className="w-5 h-5" />
                <span className="text-xs">Day Activity</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setServiceType("transfer");
                  setSelectedItem("Galle Fort / Unawatuna");
                }}
                className={`p-3.5 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                  serviceType === "transfer"
                    ? "border-[#FF6500] bg-[#FF6500]/5 text-[#FF6500] font-bold shadow-xs"
                    : "border-[#D4DDE5] text-[#5C6B7A] hover:border-stone-400"
                }`}
              >
                <Plane className="w-5 h-5" />
                <span className="text-xs">Airport Transfer</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setServiceType("villa");
                  setSelectedItem("ominiyet-villa-deluxe");
                }}
                className={`p-3.5 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                  serviceType === "villa"
                    ? "border-[#FF6500] bg-[#FF6500]/5 text-[#FF6500] font-bold shadow-xs"
                    : "border-[#D4DDE5] text-[#5C6B7A] hover:border-stone-400"
                }`}
              >
                <Home className="w-5 h-5" />
                <span className="text-xs">Ominiyet Villa</span>
              </button>
            </div>
          </div>

          {/* Step 2: Specific Selection Dropdown */}
          <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-[#D4DDE5]">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A2E] mb-2">
              Select Specific Itinerary / Class
            </label>
            {serviceType === "package" && (
              <select
                value={selectedItem}
                onChange={(e) => setSelectedItem(e.target.value)}
                className="w-full bg-white border border-[#D4DDE5] rounded-xl px-4 py-3 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
              >
                {dynamicPackages.length > 0 ? (
                  dynamicPackages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.price}/pax)
                    </option>
                  ))
                ) : (
                  <>
                    <option value="cultural-triangle">7D/6N Cultural Triangle & Hill Country Explorer ($680/pax)</option>
                    <option value="southern-coast">5D/4N Southern Coast, Galle & Whale Safari ($495/pax)</option>
                    <option value="wild-leopard">8D/7N Wild Sri Lanka: Leopards, Elephants & Cloud Forests ($890/pax)</option>
                    <option value="island-honeymoon">9D/8N Romantic Ceylon: Luxury Villa & Tea Castle ($1,150/pax)</option>
                    <option value="grand-odyssey">12D/11N Grand 12-Day All-Island Expedition ($1,280/pax)</option>
                  </>
                )}
                <option value="custom">Custom Multi-Day Route (I will specify in notes)</option>
              </select>
            )}

            {serviceType === "vehicle" && (
              <select
                value={selectedItem}
                onChange={(e) => setSelectedItem(e.target.value)}
                className="w-full bg-white border border-[#D4DDE5] rounded-xl px-4 py-3 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
              >
                {dynamicVehicles.length > 0 ? (
                  dynamicVehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} — ${v.dailyRate}/day
                    </option>
                  ))
                ) : (
                  <>
                    <option value="sedan">Toyota Prius / Honda Grace Sedan (1–3 Pax) — $40/day</option>
                    <option value="suv">Honda Vezel / Toyota Corolla Cross SUV (1–4 Pax) — $60/day</option>
                    <option value="van">Toyota HiAce / KDH High Roof VIP Van (5–9 Pax) — $80/day</option>
                    <option value="executive">Mercedes-Benz / BMW VIP Executive Sedan — $135/day</option>
                  </>
                )}
              </select>
            )}

            {serviceType === "activity" && (
              <select
                value={selectedItem}
                onChange={(e) => setSelectedItem(e.target.value)}
                className="w-full bg-white border border-[#D4DDE5] rounded-xl px-4 py-3 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
              >
                <option value="yala-safari">Yala National Park Leopard & Elephant Safari ($65/pax)</option>
                <option value="kandy-ella-train">Kandy to Ella Scenic Observation Train ($35/pax)</option>
                <option value="mirissa-whale-watch">Mirissa Blue Whale Watching Ocean Cruise ($55/pax)</option>
                <option value="sigiriya-pidurangala">Sigiriya Lion Rock & Pidurangala Sunrise ($50/pax)</option>
                <option value="weligama-surfing">Weligama Bay Surf Lesson & Board Hire ($30/pax)</option>
                <option value="ella-rock-trek">Ella Rock & Little Adam&apos;s Peak Ridge Trek ($30/pax)</option>
                <option value="galle-cinnamon-wellness">Authentic Ayurvedic Rejuvenation Spa ($45/pax)</option>
                <option value="udawalawe-elephants">Udawalawe Elephant Sanctuary Safari ($60/pax)</option>
              </select>
            )}

            {serviceType === "transfer" && (
              <select
                value={selectedItem}
                onChange={(e) => setSelectedItem(e.target.value)}
                className="w-full bg-white border border-[#D4DDE5] rounded-xl px-4 py-3 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
              >
                {dynamicTransfers.length > 0 ? (
                  dynamicTransfers.map((t) => (
                    <option key={t.id} value={t.destination}>
                      CMB Airport ↔ {t.destination} (${t.sedanPrice} Sedan / ${t.vanPrice} Van)
                    </option>
                  ))
                ) : (
                  <>
                    <option value="Colombo City Center">CMB Airport ↔ Colombo City ($30 Sedan / $45 Van)</option>
                    <option value="Galle Fort / Unawatuna">CMB Airport ↔ Galle Fort / Unawatuna ($70 Sedan / $95 Van)</option>
                    <option value="Negombo Beach">CMB Airport ↔ Negombo Beach ($20 Sedan / $30 Van)</option>
                    <option value="Bentota / Beruwala">CMB Airport ↔ Bentota / Beruwala ($55 Sedan / $75 Van)</option>
                    <option value="Mirissa / Weligama">CMB Airport ↔ Mirissa / Weligama ($85 Sedan / $110 Van)</option>
                    <option value="Kandy">CMB Airport ↔ Kandy Hill Capital ($65 Sedan / $90 Van)</option>
                    <option value="Sigiriya / Dambulla">CMB Airport ↔ Sigiriya / Dambulla ($85 Sedan / $115 Van)</option>
                    <option value="Ella">CMB Airport ↔ Ella ($115 Sedan / $150 Van)</option>
                  </>
                )}
              </select>
            )}

            {serviceType === "villa" && (
              <select
                value={selectedItem}
                onChange={(e) => setSelectedItem(e.target.value)}
                className="w-full bg-white border border-[#D4DDE5] rounded-xl px-4 py-3 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
              >
                <option value="ominiyet-villa-deluxe">Ominiyet Villa Unawatuna — Deluxe King Garden Room ($75/night)</option>
                <option value="ominiyet-villa-suite">Ominiyet Villa Unawatuna — Master Terrace Suite ($110/night)</option>
                <option value="ominiyet-villa-full">Full Private Villa Buyout (Up to 10 Guests) — $350/night</option>
              </select>
            )}
          </div>

          {/* Step 3: Dates & Party Size */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1A1A2E] mb-1.5">
                Arrival / Start Date *
              </label>
              <input
                type="date"
                required
                value={arrivalDate}
                onChange={(e) => setArrivalDate(e.target.value)}
                className="w-full bg-white border border-[#D4DDE5] rounded-xl px-3.5 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1A2E] mb-1.5">
                Departure / End Date
              </label>
              <input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full bg-white border border-[#D4DDE5] rounded-xl px-3.5 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1A2E] mb-1.5">
                Adults (12+ yrs)
              </label>
              <select
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                className="w-full bg-white border border-[#D4DDE5] rounded-xl px-3.5 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, "10+"].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Adult" : "Adults"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1A2E] mb-1.5">
                Children (0–11 yrs)
              </label>
              <select
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className="w-full bg-white border border-[#D4DDE5] rounded-xl px-3.5 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
              >
                {[0, 1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num} Children
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Hotel Standard Preference (for packages) */}
          {serviceType === "package" && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6B7A] mb-2">
                Accommodation Standard
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: "comfortable-3star", label: "Comfortable 3-Star & Villas", desc: "Clean, scenic, boutique bed & breakfast" },
                  { id: "boutique-4star", label: "Handpicked 4-Star Boutique", desc: "Our recommended signature luxury standard" },
                  { id: "luxury-5star", label: "5-Star & Heritage Castles", desc: "Ceylon Tea Trails, Heritance, Aman" },
                ].map((std) => (
                  <button
                    key={std.id}
                    type="button"
                    onClick={() => setHotelStandard(std.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      hotelStandard === std.id
                        ? "border-[#FF6500] bg-[#FF6500]/5 text-[#1A1A2E] font-bold"
                        : "border-[#D4DDE5] text-[#5C6B7A] hover:border-stone-400"
                    }`}
                  >
                    <p className="text-xs font-bold">{std.label}</p>
                    <p className="text-[11px] text-[#5C6B7A] font-normal mt-0.5">{std.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Contact Details */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#5C6B7A] mb-3">
              Step 2: Lead Traveller Contact Information
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#1A1A2E] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Michael Smith"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-white border border-[#D4DDE5] rounded-xl px-4 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1A2E] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. michael@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-[#D4DDE5] rounded-xl px-4 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1A2E] mb-1.5">
                  WhatsApp / Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +44 7911 123456"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white border border-[#D4DDE5] rounded-xl px-4 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1A2E] mb-1.5">
                  Country of Residence
                </label>
                <input
                  type="text"
                  placeholder="e.g. United Kingdom, Germany, Australia"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-white border border-[#D4DDE5] rounded-xl px-4 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
                />
              </div>
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-xs font-bold text-[#1A1A2E] mb-1.5">
              Flight Numbers, Special Requests or Route Preferences
            </label>
            <textarea
              rows={3}
              placeholder="e.g. Arriving on Qatar Airways QR664 at 08:30 AM. Interested in visiting Sigiriya, photography, and a tea estate stay..."
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              className="w-full bg-white border border-[#D4DDE5] rounded-xl p-3.5 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#FF6500]"
            />
          </div>

          {/* Submit Buttons */}
          <div className="pt-4 border-t border-[#D4DDE5] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#5C6B7A]">
              <ShieldCheck className="w-4 h-4 text-[#1A7A6E] shrink-0" />
              <span>No immediate payment required · Free cancellation up to 48h</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-8 py-3.5 rounded-xl bg-[#FF6500] hover:bg-[#e05800] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#FF6500]/30 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <span>{isSubmitting ? "Submitting Inquiry..." : "Submit Booking Request"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* Direct Host WhatsApp Contact Bar */}
      <div className="mt-12 bg-white rounded-2xl border border-[#D4DDE5] p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-[#1A1A2E]">
              Prefer to book or chat in real time?
            </h4>
            <p className="text-xs text-[#5C6B7A]">
              Chat directly with our resident host in Unawatuna at <strong>+94 71 491 1257</strong>
            </p>
          </div>
        </div>

        <a
          href="https://wa.me/94714911257?text=Hi%20Ominiyet!%20I'm%20on%20your%20booking%20page%20and%20would%20like%20to%20discuss%20a%20reservation."
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs sm:text-sm shadow-md transition-colors flex items-center gap-2"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <div className="min-h-screen bg-[#F7F3ED] text-[#1A1A2E] font-sans pb-24">
      {/* ── Hero Banner ── */}
      <section className="relative w-full pt-32 pb-16 bg-gradient-to-b from-[#131324] via-[#1A1A2E] to-[#20203a] text-white px-4 sm:px-6 lg:px-8 overflow-hidden mb-12">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#FF6500]/15 blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-[1100px] mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF6500]/20 border border-[#FF6500]/40 text-[#FF6500] text-xs sm:text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Fast, Guaranteed Island Reservations</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-4">
            Book Your <span className="text-[#FF6500]">Sri Lanka Journey</span>
          </h1>

          <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto font-light leading-relaxed">
            Reserve your private chauffeur vehicle, multi-day tour package, day excursion, or Ominiyet Villa stay. Upfront pricing, zero hidden fees, and complete flexibility.
          </p>
        </div>
      </section>

      {/* Main Form wrapped in Suspense for useSearchParams */}
      <div className="px-4 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="max-w-[1100px] mx-auto p-12 text-center text-[#5C6B7A]">
              Loading booking engine...
            </div>
          }
        >
          <BookingForm />
        </Suspense>
      </div>
    </div>
  );
}
