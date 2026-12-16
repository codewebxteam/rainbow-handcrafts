"use client";

import Image from "next/image";
import { INSTAGRAM_POSTS } from "@/data/reviews";

export default function InstagramUgc({ posts = INSTAGRAM_POSTS }) {
  const instagramUrl = "https://instagram.com/rainbowartcraft";

  return (
    <section className="py-10 sm:py-14 bg-white border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-8 space-y-1">
          <div className="flex items-center justify-center gap-2">
            <span className="text-xl">📸</span>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
              Follow Our Creative Journey
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 font-normal">
            Get inspired by real homes and happy customers. Tag us{" "}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-900 font-bold hover:underline"
            >
              @rainbowartcraft
            </a>
          </p>
        </div>

        {/* 6 Square Photos in 1 row on Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {posts.slice(0, 6).map((post) => (
            <a
              key={post.id}
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View Instagram post by ${post.handle}`}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 block bg-stone-100 border border-stone-200/80"
            >
              <Image
                src={post.image}
                alt={post.caption || "Rainbow Art & Craft Instagram"}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              />

              {/* Gentle hover overlay */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center text-white">
                <span className="text-xs font-bold bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-xs">
                  @rainbowartcraft
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
