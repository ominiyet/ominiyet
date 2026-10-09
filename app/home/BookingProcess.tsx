"use client";

interface StepItem {
  step: number;
  title: string;
  description: string;
  isHighlight?: boolean;
}

const steps: StepItem[] = [
  {
    step: 1,
    title: "Share Your Vision",
    description:
      "Tell us your travel dates, interests, group size, and budget via WhatsApp, email, or the enquiry form.",
  },
  {
    step: 2,
    title: "Receive Your Plan",
    description:
      "We craft a personalised itinerary within 24 hours — fully tailored, zero obligation to proceed.",
  },
  {
    step: 3,
    title: "Confirm & Relax",
    description:
      "Approve the plan and we handle everything — hotels, vehicles, guides, park tickets, and transfers.",
  },
  {
    step: 4,
    title: "Experience Sri Lanka",
    description:
      "We greet you at the airport. Your private journey begins — with our team available 24/7 throughout.",
    isHighlight: true,
  },
];

export default function BookingProcess() {
  return (
    <section className="w-full bg-[#FAF8F5] py-16 sm:py-24 font-sans border-t border-stone-200/60">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2.5">
            THE PROCESS
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold text-[#1A1A2E] tracking-tight leading-tight">
            From Idea to Adventure in 4 Steps
          </h2>
        </div>

        {/* 4 Steps Horizontal Layout */}
        <div className="relative">
          {/* Connecting Line (visible on desktop) */}
          <div className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#1A7A6E] via-[#1A7A6E] to-[#FF6500] -z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 relative z-10">
            {steps.map((item) => (
              <div
                key={item.step}
                className="flex flex-col items-center text-center group"
              >
                {/* Step Number Circle */}
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center font-extrabold text-lg sm:text-xl shadow-md transition-transform duration-300 group-hover:scale-110 mb-5 select-none ${
                    item.isHighlight
                      ? "bg-[#FF6500] text-white shadow-orange-500/30 ring-4 ring-orange-100"
                      : "bg-[#0c4a43] text-white shadow-teal-900/20 ring-4 ring-teal-50"
                  }`}
                >
                  {item.step}
                </div>

                {/* Step Title */}
                <h3
                  className={`text-base sm:text-lg font-bold mb-2 transition-colors ${
                    item.isHighlight
                      ? "text-[#FF6500] group-hover:text-[#E05500]"
                      : "text-[#1A1A2E] group-hover:text-[#1A7A6E]"
                  }`}
                >
                  {item.title}
                </h3>

                {/* Step Description */}
                <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed max-w-[260px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
