"use client";

import Link from "next/link";
import { Menu, Plus, Globe, Percent, Bell, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function VendorHeader({ setIsMobileOpen }) {
  const { vendorProfile } = useAuth();
  const commission = vendorProfile?.commissionRate || 15;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200 px-4 lg:px-8 py-3.5 flex items-center justify-between">
      {/* Left: Mobile Toggle & Store Title */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setIsMobileOpen(true)}
          className="p-2 -ml-2 rounded-xl text-stone-700 hover:bg-stone-100 lg:hidden cursor-pointer"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-bold text-stone-800 hidden sm:inline">Storefront Status: Online</span>
        </div>
      </div>

      {/* Right Tools: Commission rate, Add Product, Storefront */}
      <div className="flex items-center gap-2.5 sm:gap-4">
        {/* Commission Rate Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
          <Percent className="w-3.5 h-3.5 text-amber-700" />
          <span>Platform Commission: <strong>{commission}%</strong></span>
        </div>

        {/* Quick Add Product CTA */}
        <Link
          href="/vendor/products/new"
          className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl bg-stone-900 hover:bg-black text-[#F6C41E] text-xs font-bold shadow-xs transition-all border border-stone-800"
        >
          <Plus className="w-4 h-4" />
          <span>List Product</span>
        </Link>

        {/* Storefront Link */}
        <Link
          href="/"
          target="_blank"
          title="Visit Live Storefront"
          className="p-2 rounded-xl text-stone-700 hover:bg-stone-100 transition-colors flex items-center gap-1.5 text-xs font-semibold"
        >
          <Globe className="w-4 h-4 text-[#D97706]" />
          <span className="hidden md:inline">Storefront</span>
        </Link>
      </div>
    </header>
  );
}
