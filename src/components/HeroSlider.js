"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/banners";

export default function HeroSlider({ slides = HERO_SLIDES, interval = 5000 }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, interval);
    return () => clearInterval(timer);
  }, [interval, nextSlide]);

  return (
    <section className="relative w-full bg-[#FAF7F2] py-2 sm:py-4 px-2 sm:px-4 md:px-6 select-none">
      <div className="max-w-7xl mx-auto relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-stone-900 aspect-[4/5] sm:aspect-[16/9] md:aspect-[21/9] lg:aspect-[24/10] min-h-[460px] sm:min-h-[420px]">
        
        {slides.map((slide, index) => {
          const isActive = index === currentIndex;

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Desktop Artwork */}
              <div className="hidden sm:block absolute inset-0 w-full h-full">
                <Image
                  src={slide.desktopBanner}
                  alt={`${slide.headingLine1} ${slide.headingAccent}`}
                  fill
                  priority={index === 0}
                  className="w-full h-full object-cover object-center"
                  sizes="100vw"
                  quality={95}
                />
              </div>

              {/* Mobile Dedicated Artwork */}
              <div className="block sm:hidden absolute inset-0 w-full h-full">
                <Image
                  src={slide.mobileBanner || slide.desktopBanner}
                  alt={`${slide.headingLine1} ${slide.headingAccent}`}
                  fill
                  priority={index === 0}
                  className="w-full h-full object-cover object-center"
                  sizes="100vw"
                />
              </div>

              {/* Gentle Scrim on text side so typography is crystal clear without covering the image */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent w-full md:w-3/5" />

              {/* Overlay Content */}
              <div className="relative h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 flex flex-col justify-center items-start z-20">
                <div className="max-w-xl text-left space-y-3 sm:space-y-4">
                  
                  {/* Eyebrow Badge */}
                  <div className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/95 drop-shadow-sm">
                    {slide.eyebrow}
                  </div>

                  {/* Heading */}
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-white leading-[1.15] drop-shadow-md">
                    <span>{slide.headingLine1}</span> <br />
                    <span>{slide.headingLine2} </span>
                    <span className="text-[#F6C41E] font-serif italic font-normal tracking-wide">
                      {slide.headingAccent}
                    </span>
                  </h1>

                  {/* Subheading */}
                  <p className="text-xs sm:text-sm md:text-base text-stone-100/95 font-normal leading-relaxed max-w-lg drop-shadow-sm">
                    {slide.subheading}
                  </p>

                  {/* CTA Button */}
                  <div className="pt-2">
                    <Link
                      href={slide.ctaUrl}
                      className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full bg-[#F6C41E] hover:bg-[#E5B215] text-[#1E1B18] font-bold text-xs sm:text-sm transition-all shadow-md active:scale-95 group"
                    >
                      <span>{slide.ctaText}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>

                  {/* 4 Feature Badges below CTA */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-3 text-[10px] sm:text-xs text-white font-medium">
                    {slide.features?.map((feat, fIdx) => (
                      <div 
                        key={fIdx} 
                        className="inline-flex items-center gap-1.5 bg-black/35 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#F6C41E]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>

            </div>
          );
        })}

        {/* Left Arrow Button */}
        <button
          onClick={(e) => { e.preventDefault(); prevSlide(); }}
          aria-label="Previous Slide"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/80 hover:bg-white text-stone-800 flex items-center justify-center transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-xs"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right Arrow Button */}
        <button
          onClick={(e) => { e.preventDefault(); nextSlide(); }}
          aria-label="Next Slide"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/80 hover:bg-white text-stone-800 flex items-center justify-center transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-xs"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Pagination Dots */}
        <div className="absolute bottom-3 sm:bottom-4 inset-x-0 z-30 flex justify-center items-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => { e.preventDefault(); setCurrentIndex(idx); }}
              aria-label={`Go to slide ${idx + 1}`}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex
                  ? "w-6 h-2 bg-[#F6C41E]"
                  : "w-2 h-2 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
