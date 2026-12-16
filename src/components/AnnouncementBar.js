"use client";

import { useState } from "react";
import { Sparkles, Truck, Heart, Tag, Copy, Check } from "lucide-react";

export default function AnnouncementBar() {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.preventDefault();
    if (navigator.clipboard) {
      navigator.clipboard.writeText("HELLO10");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full bg-[#F6C41E] text-[#1E1B18] text-[11px] sm:text-xs font-semibold py-2 px-3 border-b border-amber-400/40 select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between sm:justify-center gap-2 sm:gap-6 flex-wrap text-center">
        
        {/* Item 1 */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span>🚚</span>
          <span>Free Shipping on orders above ₹499</span>
        </div>

        <span className="hidden md:inline text-amber-900/30">|</span>

        {/* Item 2 */}
        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          <span>✨</span>
          <span>Handmade with Love</span>
        </div>

        <span className="hidden md:inline text-amber-900/30">|</span>

        {/* Item 3 */}
        <div className="hidden lg:flex items-center gap-1.5 shrink-0">
          <span>💛</span>
          <span>Support Local Artisans</span>
        </div>

        <span className="hidden md:inline text-amber-900/30">|</span>

        {/* Item 4: Coupon */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span>Get 10% OFF on your first order</span>
          <span className="text-amber-900/30">|</span>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1 font-bold underline underline-offset-2 hover:text-black cursor-pointer bg-white/40 hover:bg-white/70 px-1.5 py-0.5 rounded transition-all active:scale-95"
            title="Click to copy coupon code HELLO10"
          >
            <span>Use Code: HELLO10</span>
            {copied ? (
              <Check className="w-3 h-3 text-emerald-800" />
            ) : (
              <Copy className="w-2.5 h-2.5 opacity-60" />
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
