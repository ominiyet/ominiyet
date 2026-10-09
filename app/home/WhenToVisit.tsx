"use client";

import { useEffect, useState } from "react";
import {
  Sun,
  CloudSun,
  CloudRain,
  CloudSunRain,
  Cloud,
  X,
  Compass,
  Thermometer,
  Calendar,
  Sparkles,
} from "lucide-react";
import {
  MonthWeatherData,
  DEFAULT_SEASONS,
  fetchActiveSeasons,
} from "@/lib/seasonData";

function renderWeatherIcon(iconType: string) {
  switch (iconType) {
    case "cloud-rain":
      return <CloudRain className="w-6 h-6 text-sky-400" />;
    case "sun-cloud":
      return <CloudSun className="w-6 h-6 text-amber-300" />;
    case "cloud":
      return <Cloud className="w-6 h-6 text-slate-300" />;
    default:
      return <Sun className="w-6 h-6 text-amber-400" />;
  }
}

export default function WhenToVisit() {
  const [monthsData, setMonthsData] = useState<MonthWeatherData[]>(DEFAULT_SEASONS);
  const [selectedMonth, setSelectedMonth] = useState<MonthWeatherData | null>(null);

  useEffect(() => {
    async function load() {
      const data = await fetchActiveSeasons();
      if (data && data.length > 0) {
        setMonthsData(data);
      }
    }
    load();
  }, []);

  return (
    <section className="w-full bg-[#1A1A2E] text-white py-14 sm:py-20 font-sans border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <p className="text-[#FF6500] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
            WHEN TO VISIT
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white tracking-tight">
            Best Time to Travel Sri Lanka
          </h2>
          <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-2xl">
            Sri Lanka benefits from two distinct monsoon cycles — meaning when one coast experiences rain, the opposite coast enjoys glorious tropical sunshine. Click any month for climate advice.
          </p>
        </div>

        {/* 12 Months Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2 sm:gap-2.5">
          {monthsData.map((item) => {
            const isBest = item.status === "best";
            const isGood = item.status === "good";
            const isEast = item.status === "east";

            return (
              <div
                key={item.month}
                onClick={() => setSelectedMonth(item)}
                className={`rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-between text-center min-h-[165px] sm:min-h-[178px] transition-all duration-300 hover:scale-[1.04] cursor-pointer select-none ${
                  isBest
                    ? "bg-[#0b2b2f]/80 border border-[#147e7a]/70 hover:border-[#2dd4bf]/90 shadow-[0_4px_20px_rgba(20,126,122,0.18)]"
                    : isEast
                    ? "bg-[#2d1b11]/85 border border-[#FF6500]/60 hover:border-[#FF6500] shadow-[0_4px_20px_rgba(255,101,0,0.18)]"
                    : isGood
                    ? "bg-[#291f14]/85 border border-amber-600/50 hover:border-amber-400 shadow-sm"
                    : "bg-[#222238]/70 border border-white/10 hover:border-white/20 shadow-sm"
                }`}
              >
                {/* Month Name */}
                <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-white/80 uppercase">
                  {item.month}
                </span>

                {/* Weather Icon */}
                <div className="my-1.5 flex items-center justify-center h-8">
                  {renderWeatherIcon(item.iconType)}
                </div>

                {/* Temp & Rain */}
                <div className="my-1">
                  <span className="block text-sm sm:text-[15px] font-bold text-white leading-tight">
                    {item.temp}
                  </span>
                  <span className="block text-[10px] sm:text-[11px] text-white/60 leading-tight mt-0.5 whitespace-nowrap">
                    {item.rain}
                  </span>
                </div>

                {/* Badge or placeholder spacing */}
                <div className="h-6 flex items-center justify-center">
                  {item.badge ? (
                    <span
                      className={`text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase ${
                        isBest
                          ? "bg-[#147e7a]/40 text-[#2dd4bf] border border-[#147e7a]"
                          : isEast
                          ? "bg-[#FF6500]/25 text-[#FF6500] border border-[#FF6500]/60"
                          : isGood
                          ? "bg-amber-500/25 text-amber-400 border border-amber-500/50"
                          : "bg-white/10 text-white/70"
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : (
                    <span className="inline-block w-4 h-0.5 bg-white/10 rounded" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend / Key */}
        <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-8 text-xs sm:text-[13px] text-white/70">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2dd4bf] shrink-0" />
            <span>Best – minimal rain, all regions open</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF6500] shrink-0" />
            <span>East Coast Prime – dry and sunny in Arugam Bay & Trincomalee</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0" />
            <span>Good – pleasant weather, great value</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white/35 shrink-0" />
            <span>Average – quieter, better prices</span>
          </div>
        </div>
      </div>

      {/* Month Climate Guidance Modal */}
      {selectedMonth && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#1A1A2E] text-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl my-8 border border-white/10 animate-in fade-in zoom-in-95 duration-200 p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  {renderWeatherIcon(selectedMonth.iconType)}
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    {selectedMonth.monthName} ({selectedMonth.month})
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-white/60">
                    <span className="flex items-center gap-1">
                      <Thermometer className="w-3.5 h-3.5 text-amber-400" />
                      {selectedMonth.temp}
                    </span>
                    <span>•</span>
                    <span>{selectedMonth.rain}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedMonth(null)}
                className="text-white/60 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#FF6500] uppercase tracking-wider">
                <Compass className="w-4 h-4 text-[#FF6500]" />
                Foreign Tourist Climate Recommendation
              </div>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                {selectedMonth.climateGuide ||
                  `${selectedMonth.monthName} features average temperatures of ${selectedMonth.temp} with ${selectedMonth.rain}. Inquire with our villa concierge to tailor your custom itinerary for the best sunny regions.`}
              </p>
            </div>

            <button
              onClick={() => setSelectedMonth(null)}
              className="w-full py-2.5 rounded-xl bg-[#147e7a] hover:bg-[#116966] text-white text-xs font-bold transition-all"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
