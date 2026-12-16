"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROMO_DUAL_CARDS } from "@/data/banners";

export default function FeaturedCollectionBanner({ data = PROMO_DUAL_CARDS }) {
  const { card1, card2 } = data;

  return (
    <section className="py-6 sm:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          
          {/* Card 1: Festive Collection (Warm Yellow/Cream) */}
          <div className="relative rounded-3xl overflow-hidden bg-[#FFF9E6] border border-amber-200/60 p-6 sm:p-8 flex flex-col justify-between min-h-[220px] sm:min-h-[260px] shadow-sm hover:shadow-md transition-all duration-300 group">
            
            {/* Background Decorative Graphic/Image on Right */}
            <div className="absolute right-0 bottom-0 top-0 w-1/2 sm:w-5/12 overflow-hidden pointer-events-none">
              <div className="relative w-full h-full">
                <Image
                  src={card1.image}
                  alt={card1.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 50vw, 30vw"
                />
                {/* Gentle fade into background */}
                <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#FFF9E6] to-transparent" />
              </div>
            </div>

            {/* Left Content */}
            <div className="relative z-10 max-w-[55%] space-y-2">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
                {card1.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                {card1.subtitle}
              </p>
            </div>

            {/* Button */}
            <div className="relative z-10 pt-4">
              <Link
                href={card1.ctaUrl}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F6C41E] hover:bg-[#E5B215] text-[#1E1B18] font-bold text-xs sm:text-sm transition-all shadow-xs active:scale-95 group/btn"
              >
                <span>{card1.ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>

          </div>

          {/* Card 2: Personalized Handmade Gifts (Soft Blush Pink) */}
          <div className="relative rounded-3xl overflow-hidden bg-[#FFF0F3] border border-rose-200/60 p-6 sm:p-8 flex flex-col justify-between min-h-[220px] sm:min-h-[260px] shadow-sm hover:shadow-md transition-all duration-300 group">
            
            {/* Background Decorative Graphic/Image on Right */}
            <div className="absolute right-0 bottom-0 top-0 w-1/2 sm:w-5/12 overflow-hidden pointer-events-none">
              <div className="relative w-full h-full">
                <Image
                  src={card2.image}
                  alt={card2.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 50vw, 30vw"
                />
                {/* Gentle fade into background */}
                <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#FFF0F3] to-transparent" />
              </div>
            </div>

            {/* Left Content */}
            <div className="relative z-10 max-w-[55%] space-y-2">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
                {card2.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                {card2.subtitle}
              </p>
            </div>

            {/* Button */}
            <div className="relative z-10 pt-4">
              <Link
                href={card2.ctaUrl}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F43F5E] hover:bg-[#E11D48] text-white font-bold text-xs sm:text-sm transition-all shadow-xs active:scale-95 group/btn"
              >
                <span>{card2.ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
