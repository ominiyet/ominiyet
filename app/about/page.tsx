"use client";

import Link from "next/link";
import {
  Compass,
  HeartHandshake,
  ShieldCheck,
  Star,
  Users,
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  Award,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const STATS = [
  { value: "2,400+", label: "Happy Travellers Welcomed", sub: "Since 2014" },
  { value: "4.9 ★", label: "Average Google & TripAdvisor Rating", sub: "Based on 380+ reviews" },
  { value: "40+", label: "Countries Represented", sub: "Global guest community" },
  { value: "10+ Yrs", label: "Unbroken Island Experience", sub: "Local mastery" },
];

const VALUES = [
  {
    icon: Compass,
    title: "Deep Island Heritage",
    desc: "We are not an anonymous online reseller. Born and raised in southern Sri Lanka, we know the tucked-away lagoons, the family tea growers, and the exact hour to watch leopards drink at Yala waterholes.",
  },
  {
    icon: ShieldCheck,
    title: "Uncompromising Safety",
    desc: "Every chauffeur is thoroughly vetted, licensed by the Sri Lanka Tourism Development Authority (SLTDA), and certified in first aid. All our fleet vehicles undergo rigorous monthly safety inspections.",
  },
  {
    icon: HeartHandshake,
    title: "Transparent & Fair Pricing",
    desc: "We believe in honest island tourism. No hidden highway surcharges, no pressured souvenir factory commissions, and no confusing currency conversions. What we quote upfront is exactly what you pay.",
  },
  {
    icon: MessageSquare,
    title: "24/7 Direct Host Access",
    desc: "From the moment you touch down at CMB Airport until you board your return flight, our host team is reachable in real-time via WhatsApp (+94 71 491 1257) for flight adjustments, restaurant bookings, or medical needs.",
  },
];

const REVIEWS = [
  {
    name: "Elena & Marcus Richter",
    country: "Munich, Germany",
    text: "Ominiyet turned our 10-day Sri Lanka honeymoon into the most magical trip of our lives. Our chauffeur, Nimal, felt like family within 24 hours. The villa in Unawatuna was peaceful beyond words.",
    stars: 5,
    tag: "10-Day Private Tour",
  },
  {
    name: "David & Sarah Chen",
    country: "Singapore",
    text: "Booking a private HiAce van for our family of 6 was the best decision we made. Incredible driving along the mountain curves to Ella, and our kids loved the elephant encounters in Udawalawe!",
    stars: 5,
    tag: "Family Highland Journey",
  },
  {
    name: "Sophie Laurent",
    country: "Paris, France",
    text: "Honest, reliable, and exceptionally polite. They handled our late flight arrival without a hiccup and planned an unforgettable sunrise climb up Sigiriya. Will recommend to everyone visiting Sri Lanka.",
    stars: 5,
    tag: "Cultural Triangle & Safari",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F7F3ED] text-[#1A1A2E] font-sans pb-24">
      {/* ── Hero Banner ── */}
      <section className="relative w-full pt-32 pb-24 bg-gradient-to-b from-[#131324] via-[#1A1A2E] to-[#20203a] text-white px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[850px] h-[360px] bg-[#FF6500]/15 blur-[130px] pointer-events-none rounded-full" />

        <div className="max-w-[1300px] mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF6500]/20 border border-[#FF6500]/40 text-[#FF6500] text-xs sm:text-sm font-semibold mb-6">
            <Award className="w-4 h-4" />
            <span>Sri Lankan Hospitality Rooted in Unawatuna & Galle</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            About <span className="text-[#FF6500]">Ominiyet</span> Villa & Tours
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Founded with a simple promise: to share the raw beauty, rich traditions, and heartfelt warmth of our tropical island with travellers seeking authentic, worry-free journeys.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/packages"
              className="px-6 py-3.5 rounded-xl bg-[#FF6500] hover:bg-[#e05800] text-white font-bold text-sm shadow-lg shadow-[#FF6500]/30 transition-all flex items-center gap-2"
            >
              <span>Explore Island Packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/94714911257"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm backdrop-blur-sm transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-[#FF6500]" />
              <span>Connect with Host on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Key Stats ── */}
      <section className="bg-white border-b border-[#D4DDE5] py-10 px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-[1300px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#FF6500] block mb-1">
                {stat.value}
              </span>
              <h4 className="font-bold text-sm text-[#1A1A2E]">{stat.label}</h4>
              <p className="text-xs text-[#5C6B7A] mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Our Story ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1000&q=80"
                alt="Galle Fort and Southern Sri Lanka"
                className="w-full h-[420px] sm:h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs text-amber-300 font-bold uppercase tracking-wider block">
                  Our Origins
                </span>
                <h3 className="text-xl sm:text-2xl font-bold mt-1">
                  From a Peaceful Villa in Unawatuna to Island-Wide Journeys
                </h3>
              </div>
            </div>

            {/* Small floating badge */}
            <div className="absolute -bottom-6 -right-6 hidden sm:block bg-white rounded-2xl p-4 shadow-xl border border-[#D4DDE5] max-w-xs">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-teal-50 text-[#1A7A6E]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#1A1A2E]">SLTDA Licensed</p>
                  <p className="text-[11px] text-[#5C6B7A]">Official Sri Lanka Tourism Provider</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-[#FF6500] text-xs sm:text-sm font-bold uppercase tracking-widest block">
              The Ominiyet Story
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#1A1A2E] leading-tight">
              Hospitality is in our blood. We treat every visitor as family.
            </h2>
            <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
              Ominiyet began as a boutique private villa retreat situated minutes from the turquoise coral reefs of Unawatuna and the historic colonial walls of Galle Fort. As our international guests fell in love with Sri Lanka, they repeatedly asked us to organize their travel across the island.
            </p>
            <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
              Today, Ominiyet has grown into a premier travel concierge and private chauffeur service, operating a fleet of hybrid sedans, premium crossover SUVs, and VIP high-roof vans. Yet our core philosophy remains unchanged: every guest enjoys direct, unhurried, personalized attention from our host team.
            </p>

            <div className="pt-2 space-y-3">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#1A1A2E] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#1A7A6E] shrink-0" />
                <span>Zero commission stops — we only recommend authentic spots we love</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#1A1A2E] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#1A7A6E] shrink-0" />
                <span>Custom daily paces suited to families, couples, and photography lovers</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#1A1A2E] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#1A7A6E] shrink-0" />
                <span>24/7 on-call host coordination from arrival to departure</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#FF6500] text-xs sm:text-sm font-bold uppercase tracking-widest block mb-2">
            Why Choose Ominiyet
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A2E]">
            Our Guiding Pillars of Service
          </h2>
          <p className="text-xs sm:text-sm text-[#5C6B7A] mt-2">
            What makes traveling with Ominiyet fundamentally different from standard bus tours and generic OTAs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {VALUES.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={idx}
                className="bg-white p-8 rounded-3xl border border-[#D4DDE5] shadow-sm hover:shadow-lg transition-all"
              >
                <div className="p-3.5 rounded-2xl bg-[#F7F3ED] text-[#FF6500] w-fit mb-5 border border-[#D4DDE5]/60">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">{val.title}</h3>
                <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Guest Testimonials ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#FF6500] text-xs sm:text-sm font-bold uppercase tracking-widest block mb-2">
            Traveller Stories
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A2E]">
            Loved by Travellers Worldwide
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev, i) => (
            <div
              key={i}
              className="bg-white p-6 sm:p-8 rounded-3xl border border-[#D4DDE5] shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(rev.stars)].map((_, s) => (
                    <Star key={s} className="w-4 h-4 text-amber-500 fill-amber-500" />
                  ))}
                </div>
                <span className="inline-block px-2.5 py-1 rounded-full bg-teal-50 text-[#1A7A6E] text-[11px] font-bold mb-4">
                  {rev.tag}
                </span>
                <p className="text-xs sm:text-sm text-[#5C6B7A] italic leading-relaxed mb-6">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4DDE5]">
                <h4 className="font-bold text-sm text-[#1A1A2E]">{rev.name}</h4>
                <p className="text-xs text-[#5C6B7A]">{rev.country}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Official Contact & Office Information ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="bg-white rounded-3xl border border-[#D4DDE5] p-8 sm:p-12 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-[#FF6500] text-xs sm:text-sm font-bold uppercase tracking-widest block">
                Direct Contact
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#1A1A2E]">
                Talk Directly with Our Resident Host
              </h3>
              <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
                Whether you need advice on seasonal weather patterns, want to customize an existing route, or want to check vehicle availability, our team is always on hand.
              </p>

              <div className="space-y-3 pt-2 text-xs sm:text-sm text-[#1A1A2E]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FF6500] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block">Ominiyet Villa:</strong>
                    <span className="text-[#5C6B7A]">Yaddehimulla Road, Unawatuna, Galle, Southern Province, Sri Lanka</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#1A7A6E] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block">Colombo Liaison Office:</strong>
                    <span className="text-[#5C6B7A]">No. 12, Marine Drive, Colombo 03, Sri Lanka</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#FF6500] shrink-0" />
                  <div>
                    <strong className="mr-2">Host Direct Phone:</strong>
                    <a href="tel:+94714911257" className="text-[#FF6500] hover:underline font-semibold">
                      +94 71 491 1257
                    </a>
                    <span className="text-[#5C6B7A] mx-2">/</span>
                    <a href="tel:+94706459413" className="text-[#5C6B7A] hover:underline">
                      +94 70 645 9413
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#FF6500] shrink-0" />
                  <div>
                    <strong className="mr-2">Official Email:</strong>
                    <a href="mailto:hello@ominiyet.lk" className="text-[#FF6500] hover:underline font-semibold">
                      hello@ominiyet.lk
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#F7F3ED] rounded-2xl p-6 sm:p-8 border border-[#D4DDE5] text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366] mx-auto">
                <MessageSquare className="w-8 h-8" />
              </div>

              <h4 className="text-xl font-bold text-[#1A1A2E]">
                Instant WhatsApp Assistance
              </h4>
              <p className="text-xs sm:text-sm text-[#5C6B7A] max-w-md mx-auto">
                Get an instant quote, itinerary suggestions, and vehicle confirmations directly on WhatsApp.
              </p>

              <div className="pt-2">
                <a
                  href="https://wa.me/94714911257?text=Hi%20Ominiyet!%20I'm%20planning%20a%20trip%20to%20Sri%20Lanka%20and%20would%20like%20to%20speak%20with%20you."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm shadow-lg shadow-[#25D366]/30 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Start WhatsApp Chat (+94 71 491 1257)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
