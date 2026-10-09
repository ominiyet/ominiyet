"use client";

import { useState, useEffect } from "react";
import {
  Utensils,
  Hotel,
  Car,
  Ticket,
  ArrowLeftRight,
  RefreshCw,
  TrendingUp,
} from "lucide-react";

interface CurrencyOption {
  code: string;
  name: string;
  defaultRateToLkr: number;
  flag: string;
  symbol: string;
}

const SUPPORTED_CURRENCIES: CurrencyOption[] = [
  { code: "USD", name: "US Dollar", defaultRateToLkr: 321.1, flag: "🇺🇸", symbol: "$" },
  { code: "EUR", name: "Euro", defaultRateToLkr: 346.5, flag: "🇪🇺", symbol: "€" },
  { code: "GBP", name: "British Pound", defaultRateToLkr: 406.0, flag: "🇬🇧", symbol: "£" },
  { code: "AED", name: "UAE Dirham", defaultRateToLkr: 87.4, flag: "🇦🇪", symbol: "AED" },
  { code: "AUD", name: "Australian Dollar", defaultRateToLkr: 210.5, flag: "🇦🇺", symbol: "A$" },
  { code: "CAD", name: "Canadian Dollar", defaultRateToLkr: 235.2, flag: "🇨🇦", symbol: "C$" },
  { code: "SGD", name: "Singapore Dollar", defaultRateToLkr: 242.0, flag: "🇸🇬", symbol: "S$" },
  { code: "CHF", name: "Swiss Franc", defaultRateToLkr: 360.5, flag: "🇨🇭", symbol: "CHF" },
  { code: "INR", name: "Indian Rupee", defaultRateToLkr: 3.85, flag: "🇮🇳", symbol: "₹" },
  { code: "JPY", name: "Japanese Yen", defaultRateToLkr: 2.15, flag: "🇯🇵", symbol: "¥" },
];

const budgetGuides = [
  {
    icon: Utensils,
    iconBg: "bg-emerald-50 text-[#1A7A6E]",
    title: "Average Daily Meal Cost",
    description:
      "Local restaurant: ~$3–5 per meal. Mid-range: ~$10–18 per meal. Fine dining: $25–50+. Sri Lanka is superb value for food lovers.",
  },
  {
    icon: Hotel,
    iconBg: "bg-orange-50 text-[#FF6500]",
    title: "Accommodation Budget Guide",
    description:
      "Guesthouses from $20/night. Boutique hotels $60–120/night. 5-star resorts from $180–350/night. Best value: boutique hill-country lodges around Ella.",
  },
  {
    icon: Car,
    iconBg: "bg-red-50 text-red-500",
    title: "Our Vehicle Pricing",
    description:
      "Sedan from $35/day with driver. SUV from $55/day. All vehicles include professional English-speaking chauffeur, WiFi, and full insurance.",
  },
  {
    icon: Ticket,
    iconBg: "bg-rose-50 text-rose-500",
    title: "Key Attraction Entry Fees",
    description:
      "Sigiriya: ~$30. Dambulla Cave Temple: ~$12. Yala National Park jeep: ~$60/vehicle. Elephant orphanage Pinnawala: ~$15. We include all entrances in our packages.",
  },
];

export default function CurrencyBudget() {
  const [amount, setAmount] = useState<number>(100);
  const [selectedCurrency, setSelectedCurrency] = useState<string>("USD");
  const [isLkrToBase, setIsLkrToBase] = useState<boolean>(false);
  const [ratesMap, setRatesMap] = useState<Record<string, number>>({});
  const [loadingRates, setLoadingRates] = useState<boolean>(true);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  // Fetch live exchange rates from our free API endpoint
  const fetchLiveRates = async () => {
    try {
      setLoadingRates(true);
      const res = await fetch("/api/currency");
      const data = await res.json();

      if (data && data.rates && data.rates.LKR) {
        const lkrBase = data.rates.LKR;
        const newMap: Record<string, number> = {};

        SUPPORTED_CURRENCIES.forEach((curr) => {
          if (curr.code === "USD") {
            newMap["USD"] = lkrBase;
          } else if (data.rates[curr.code]) {
            // 1 unit of foreign currency = lkrBase / data.rates[code]
            newMap[curr.code] = lkrBase / data.rates[curr.code];
          } else {
            newMap[curr.code] = curr.defaultRateToLkr;
          }
        });

        setRatesMap(newMap);
        if (data.lastUpdated) {
          setLastUpdated(data.lastUpdated);
        }
      }
    } catch {
      // Fallback already built-in
    } finally {
      setLoadingRates(false);
    }
  };

  useEffect(() => {
    fetchLiveRates();
  }, []);

  const currentCurrency =
    SUPPORTED_CURRENCIES.find((c) => c.code === selectedCurrency) ||
    SUPPORTED_CURRENCIES[0];

  const rateToLkr = ratesMap[selectedCurrency] || currentCurrency.defaultRateToLkr;

  // Calculation based on direction
  const convertedValue = isLkrToBase
    ? (amount || 0) / (rateToLkr || 1)
    : (amount || 0) * (rateToLkr || 1);

  const getRateFor = (code: string) => {
    const r = ratesMap[code];
    if (r) return r.toFixed(2);
    const def = SUPPORTED_CURRENCIES.find((c) => c.code === code);
    return (def?.defaultRateToLkr || 320).toFixed(2);
  };

  return (
    <section className="w-full bg-[#FAF8F5] py-14 sm:py-20 font-sans border-t border-stone-200/60">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
            TRAVEL PLANNING
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#1A1A2E] tracking-tight">
            Currency &amp; Travel Budget
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-2xl">
            Plan your spending before you arrive — Sri Lanka is excellent value for money.
          </p>
        </div>

        {/* 2-Column Grid: Left Currency Converter, Right Budget Guides */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Quick Converter Card */}
          <div className="lg:col-span-5 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-[0_4px_25px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs sm:text-[13px] font-bold text-[#1A7A6E] uppercase tracking-wider">
                QUICK CONVERTER
              </h3>

              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Live Rates</span>
              </div>
            </div>

            {/* Input Row: Amount & Currency Selection */}
            <div className="flex items-center gap-2.5 sm:gap-3 mb-6">
              {/* Amount Input */}
              <div className="flex-1">
                <label
                  htmlFor="currency-amount"
                  className="block text-xs font-semibold text-gray-500 mb-1.5"
                >
                  Amount ({isLkrToBase ? "LKR" : selectedCurrency})
                </label>
                <input
                  id="currency-amount"
                  type="number"
                  min="1"
                  value={amount === 0 ? "" : amount}
                  onChange={(e) => setAmount(Number(e.target.value) || 0)}
                  className="w-full h-11 px-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm font-bold text-[#1A1A2E] focus:outline-none focus:ring-2 focus:ring-[#FF6500]/40 focus:border-[#FF6500] transition"
                  placeholder="100"
                />
              </div>

              {/* Swap / Exchange Icon */}
              <div className="pt-6 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsLkrToBase(!isLkrToBase)}
                  aria-label="Convert Currency"
                  title="Swap conversion direction"
                  className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-gray-600 flex items-center justify-center transition-colors active:scale-95 cursor-pointer shadow-xs"
                >
                  <ArrowLeftRight className={`w-4 h-4 text-emerald-800 transition-transform ${isLkrToBase ? "rotate-180" : ""}`} />
                </button>
              </div>

              {/* Currency Dropdown */}
              <div className="w-36 sm:w-40 shrink-0">
                <label
                  htmlFor="currency-select"
                  className="block text-xs font-semibold text-gray-500 mb-1.5"
                >
                  {isLkrToBase ? "To" : "From"}
                </label>
                <div className="relative">
                  <select
                    id="currency-select"
                    value={selectedCurrency}
                    onChange={(e) => setSelectedCurrency(e.target.value)}
                    className="w-full h-11 pl-3 pr-8 bg-stone-50 border border-stone-200 rounded-xl text-sm font-bold text-[#1A1A2E] appearance-none focus:outline-none focus:ring-2 focus:ring-[#FF6500]/40 focus:border-[#FF6500] cursor-pointer transition"
                  >
                    {SUPPORTED_CURRENCIES.map((curr) => (
                      <option key={curr.code} value={curr.code}>
                        {curr.flag} {curr.code}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
                    ▼
                  </span>
                </div>
              </div>
            </div>

            {/* Converted Result Display Box */}
            <div className="bg-[#0c4a43] rounded-2xl p-5 text-white flex items-center justify-between mb-6 shadow-inner">
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {isLkrToBase
                    ? `${currentCurrency.symbol} ${convertedValue.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}`
                    : Math.round(convertedValue).toLocaleString()}
                </span>
                <span className="block text-xs text-white/80 font-medium mt-1">
                  {isLkrToBase
                    ? `${currentCurrency.name} (${currentCurrency.code})`
                    : "Sri Lankan Rupees (LKR)"}
                </span>
              </div>
              <div className="text-3xl sm:text-4xl shrink-0 select-none drop-shadow">
                {isLkrToBase ? currentCurrency.flag : "🇱🇰"}
              </div>
            </div>

            {/* Reference Table for Common Currencies */}
            <div className="divide-y divide-stone-100 text-xs sm:text-[13px] font-medium text-gray-700 mb-5">
              <div className="py-2.5 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span>🇺🇸</span>
                  <span className="font-semibold text-gray-800">USD 1</span>
                </span>
                <span className="font-semibold text-[#1A1A2E]">
                  ≈ LKR {getRateFor("USD")}
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span>🇪🇺</span>
                  <span className="font-semibold text-gray-800">EUR 1</span>
                </span>
                <span className="font-semibold text-[#1A1A2E]">
                  ≈ LKR {getRateFor("EUR")}
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span>🇬🇧</span>
                  <span className="font-semibold text-gray-800">GBP 1</span>
                </span>
                <span className="font-semibold text-[#1A1A2E]">
                  ≈ LKR {getRateFor("GBP")}
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span>🇦🇪</span>
                  <span className="font-semibold text-gray-800">AED 1</span>
                </span>
                <span className="font-semibold text-[#1A1A2E]">
                  ≈ LKR {getRateFor("AED")}
                </span>
              </div>
            </div>

            {/* Disclaimer Caption with Refresh Indicator */}
            <div className="flex items-center justify-between text-[11px] text-gray-400 leading-relaxed">
              <p>
                Indicative rates only · Actual rates may vary at banks and exchange counters. We price all tours in USD for transparency.
              </p>
              <button
                onClick={fetchLiveRates}
                disabled={loadingRates}
                title="Refresh Exchange Rates"
                className="p-1 rounded hover:bg-stone-100 text-gray-400 hover:text-gray-600 transition-colors shrink-0 ml-2"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingRates ? "animate-spin" : ""}`} />
              </button>
            </div>
          </div>

          {/* Right Column: 4 Budget Guide Cards */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {budgetGuides.map((guide, idx) => {
              const Icon = guide.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200/80 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4 sm:gap-5"
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${guide.iconBg}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm sm:text-base font-bold text-[#1A1A2E] mb-1.5">
                      {guide.title}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {guide.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
