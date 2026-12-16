"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/reviews";

export default function CustomerTestimonials({ testimonials = TESTIMONIALS }) {
  return (
    <section className="py-10 sm:py-14 bg-white border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="text-xl">❤️</span>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
            Customer Love
          </h2>
          <span className="text-xl">❤️</span>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {testimonials.slice(0, 3).map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Author Info */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden bg-stone-100 shrink-0">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-stone-900">
                      {t.name}
                    </h4>
                    {/* 5 Stars */}
                    <div className="flex items-center gap-0.5 text-amber-400 mt-0.5">
                      {[...Array(t.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                  &ldquo;{t.review}&rdquo;
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
