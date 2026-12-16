"use client";

import { Hand, Heart, Leaf, Palette, Truck } from "lucide-react";

export const PERKS = [
  {
    title: "100% Handmade Products",
    icon: Hand,
    bgClass: "bg-[#FEF3C7] text-amber-800",
  },
  {
    title: "Support Local Artisans",
    icon: Heart,
    bgClass: "bg-[#FFE4E6] text-rose-700",
  },
  {
    title: "Eco Friendly & Sustainable",
    icon: Leaf,
    bgClass: "bg-[#DCFCE7] text-emerald-800",
  },
  {
    title: "Unique & Custom Designs",
    icon: Palette,
    bgClass: "bg-[#FFEDD5] text-orange-800",
  },
  {
    title: "Safe & Secure Delivery",
    icon: Truck,
    bgClass: "bg-[#E0F2FE] text-sky-800",
  },
];

export default function WhyChooseRainbow() {
  return (
    <section className="py-10 sm:py-14 bg-white border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-8 sm:mb-10">
          <span className="text-xl">✨</span>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
            Why Choose Rainbow?
          </h2>
        </div>

        {/* 5 Circular Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 justify-items-center">
          {PERKS.map((perk, idx) => {
            const Icon = perk.icon;
            return (
              <div key={idx} className="flex flex-col items-center text-center space-y-2.5 max-w-[160px]">
                {/* Circular Icon Badge */}
                <div className={`w-16 h-16 sm:w-18 sm:h-18 rounded-full flex items-center justify-center ${perk.bgClass} shadow-xs transition-transform hover:scale-105 duration-300`}>
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.8]" />
                </div>

                {/* Title */}
                <h3 className="text-xs sm:text-sm font-bold text-stone-800 leading-snug">
                  {perk.title}
                </h3>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
