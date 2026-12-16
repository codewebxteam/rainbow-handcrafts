"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const RAINBOW_CATEGORIES = [
  {
    id: "home-decor",
    name: "Home Decor",
    href: "/collections/handmade-decor",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Decor%20Banner.webp?updatedAt=1792652327727",
  },
  {
    id: "wall-hangings",
    name: "Wall Hangings",
    href: "/collections/wall-art",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120",
  },
  {
    id: "handcrafted-gifts",
    name: "Handcrafted Gifts",
    href: "/collections/gifts",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Floral%20Gift%20Box%20Still%20Life.webp?updatedAt=1792652325552",
  },
  {
    id: "paintings-art",
    name: "Paintings & Art",
    href: "/collections/wall-art",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Studio%20Showcase.webp?updatedAt=1792652327980",
  },
  {
    id: "table-decor",
    name: "Table Decor",
    href: "/collections/home-living",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Golden%20Hands,%20Painted%20Pot.webp?updatedAt=1792652325323",
  },
  {
    id: "festive-seasonal",
    name: "Festive & Seasonal",
    href: "/collections/festive-collection",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Festive%20Diwali%20Diyas%20and%20Marigolds.webp?updatedAt=1792652325513",
  },
  {
    id: "custom-orders",
    name: "Custom Orders",
    href: "/collections/custom-orders",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Floral%20Gift%20Box%20Still%20Life.webp?updatedAt=1792652325552",
  },
];

export default function ShopByCategory() {
  return (
    <section className="py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎨</span>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
              Shop by Category
            </h2>
          </div>

          <Link
            href="/collections"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-stone-800 hover:text-amber-600 transition-colors group"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Categories Grid - 7 Items Responsive */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 sm:gap-4">
          {RAINBOW_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="group flex flex-col items-center text-center p-2 rounded-2xl bg-[#FFFDF7] border border-amber-900/10 hover:border-[#F6C41E] hover:shadow-md transition-all duration-300"
            >
              {/* Category Image Box */}
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-stone-100 mb-2.5">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 14vw"
                />
              </div>

              {/* Category Name */}
              <h3 className="text-xs sm:text-[13px] font-bold text-stone-800 group-hover:text-amber-800 transition-colors line-clamp-1 pb-1">
                {cat.name}
              </h3>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
