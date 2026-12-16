"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Users, Leaf, Gem } from "lucide-react";
import { ARTISAN_STORY_DATA } from "@/data/banners";

export default function BrandStory({ data = ARTISAN_STORY_DATA }) {
  return (
    <section className="py-6 sm:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl overflow-hidden bg-[#FEF9E7] border border-amber-200/70 p-6 sm:p-10 lg:p-12 shadow-sm">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Image: Golden Hands, Painted Pot */}
            <div className="lg:col-span-5 relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden shadow-md bg-stone-100">
              <Image
                src={data.image}
                alt="Artisans Handcrafting Rainbow Products"
                fill
                priority
                className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>

            {/* Right Information & Value Propositions */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6 lg:pl-6 text-left">
              
              {/* Heading */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 leading-tight">
                {data.title}
              </h2>

              {/* Subheading */}
              <p className="text-xs sm:text-sm md:text-base text-stone-700 font-normal leading-relaxed max-w-xl">
                {data.subtitle}
              </p>

              {/* 3 Value Pillars */}
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-2">
                
                {/* 1. Support Local Artisans */}
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-white/90 border border-amber-200 flex items-center justify-center text-amber-700 shadow-xs">
                    <Users className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-stone-800">
                    Support Local Artisans
                  </span>
                </div>

                {/* 2. Sustainable & Eco Friendly */}
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-white/90 border border-amber-200 flex items-center justify-center text-emerald-700 shadow-xs">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-stone-800">
                    Sustainable &amp; Eco Friendly
                  </span>
                </div>

                {/* 3. Truly Unique */}
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-white/90 border border-amber-200 flex items-center justify-center text-amber-600 shadow-xs">
                    <Gem className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-stone-800">
                    Truly Unique
                  </span>
                </div>

              </div>

              {/* CTA Button */}
              <div className="pt-2">
                <Link
                  href={data.ctaUrl || "/pages/about-us"}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#F6C41E] hover:bg-[#E5B215] text-[#1E1B18] font-bold text-xs sm:text-sm transition-all shadow-xs active:scale-95 group"
                >
                  <span>{data.ctaText || "Meet Our Artisans"}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
