"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Star, Check } from "lucide-react";
import { useCartWishlist } from "@/context/CartWishlistContext";

export default function ProductCard({ product }) {
  const { toggleWishlist, isInWishlist, addToCart } = useCartWishlist();
  const wishlisted = isInWishlist(product.id);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const imageUrl = product.images?.[0] || "/placeholder.jpg";

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-stone-200/80 hover:border-amber-300 hover:shadow-lg transition-all duration-300 flex flex-col h-full relative">
      
      {/* Product Image Area */}
      <div className="relative aspect-square w-full overflow-hidden bg-stone-100">
        <Link href={`/product/${product.slug}`} className="block w-full h-full relative">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
        </Link>

        {/* Wishlist Heart Button (Top Right) */}
        <button
          onClick={handleWishlistClick}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-stone-700 hover:text-rose-600 shadow-xs flex items-center justify-center transition-all cursor-pointer"
        >
          <Heart 
            className={`w-4 h-4 transition-transform duration-200 ${
              wishlisted ? "fill-rose-500 text-rose-500 scale-110" : ""
            }`} 
          />
        </button>
      </div>

      {/* Product Info Block */}
      <div className="p-3.5 flex flex-col flex-1 justify-between bg-white space-y-2">
        <div>
          {/* Title */}
          <Link href={`/product/${product.slug}`}>
            <h3 className="text-xs sm:text-sm font-semibold text-stone-900 line-clamp-1 hover:text-amber-700 transition-colors">
              {product.name}
            </h3>
          </Link>

          {/* Star Rating */}
          <div className="flex items-center gap-1 mt-1 text-xs">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-[11px] text-stone-400 font-medium ml-1">
              ({product.reviewsCount || 12})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mt-1.5">
            <span className="text-sm sm:text-base font-bold text-stone-900">
              ₹{product.price?.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-stone-400 line-through">
                ₹{product.originalPrice?.toLocaleString("en-IN")}
              </span>
            )}
          </div>
        </div>

        {/* Prominent Yellow "Add to Cart" Button */}
        <button
          onClick={handleQuickAdd}
          className="w-full py-2.5 px-3 rounded-xl bg-[#F6C41E] hover:bg-[#E5B215] text-[#1E1B18] text-xs sm:text-[13px] font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs active:scale-95 cursor-pointer mt-1"
        >
          {addedAnimation ? (
            <>
              <Check className="w-3.5 h-3.5 text-stone-950 stroke-[3]" />
              <span>Added!</span>
            </>
          ) : (
            <span>Add to Cart</span>
          )}
        </button>

      </div>

    </div>
  );
}
