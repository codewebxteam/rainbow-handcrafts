"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const FEATURED_COLLECTIONS = [
  {
    id: "wall-art-paintings",
    name: "Wall Art & Paintings",
    href: "/collections/wall-art",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Diwali%20De%CC%81cor%20Showcase.webp?updatedAt=1792652328120",
  },
  {
    id: "handmade-lamps",
    name: "Handmade Lamps",
    href: "/collections/handmade-decor",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Studio%20Showcase.webp?updatedAt=1792652327980",
  },
  {
    id: "table-shelf-decor",
    name: "Table & Shelf Decor",
    href: "/collections/home-living",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Golden%20Hands,%20Painted%20Pot.webp?updatedAt=1792652325323",
  },
  {
    id: "planters-pots",
    name: "Planters & Pots",
    href: "/collections/handmade-decor",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Golden%20Hands,%20Painted%20Pot.webp?updatedAt=1792652325323",
  },
  {
    id: "macrame-collection",
    name: "Macrame Collection",
    href: "/collections/handmade-decor",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Sunlit%20Boho%20Craft%20Decor%20Banner.webp?updatedAt=1792652327727",
  },
  {
    id: "handcrafted-dolls",
    name: "Handcrafted Dolls",
    href: "/collections/gifts",
    image: "https://ik.imagekit.io/rainbowartz/Rainbow/Handcrafted%20Floral%20Gift%20Box%20Still%20Life.webp?updatedAt=1792652325552",
  },
];

export default function FeaturedCollectionSection() {
  return (
    <section className="py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌿</span>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
              Featured Collection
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

        {/* 6-Column Grid on Desktop, 2/3 on Tablet/Mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {FEATURED_COLLECTIONS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex flex-col items-center text-center p-2 rounded-2xl bg-[#FFFDF7] border border-amber-900/10 hover:border-[#F6C41E] hover:shadow-md transition-all duration-300"
            >
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-stone-100 mb-2">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
              </div>

              <h3 className="text-xs sm:text-[13px] font-bold text-stone-800 group-hover:text-amber-800 transition-colors line-clamp-1 pb-1">
                {item.name}
              </h3>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

export const ShopByOccasion = FeaturedCollectionSection;
