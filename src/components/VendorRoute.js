"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Store, ShieldCheck, ArrowRight, UserCheck, Sparkles } from "lucide-react";
import { SEED_VENDORS } from "@/lib/multiVendor";

export default function VendorRoute({ children }) {
  const { user, role, isVendor, isAdmin, vendorProfile, selectDemoVendor, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-amber-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-stone-600 font-semibold uppercase tracking-wider">Verifying Vendor Access...</p>
        </div>
      </div>
    );
  }

  // If user is logged in as vendor or admin or has active vendorProfile, grant full access!
  if (isVendor || isAdmin || vendorProfile) {
    return <>{children}</>;
  }

  // Not logged in or not a vendor yet: Show Flipkart Seller Hub Access Gate
  return (
    <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-amber-100 border border-amber-300 flex items-center justify-center mx-auto text-amber-900 shadow-xs">
          <Store className="w-8 h-8 text-[#D97706]" />
        </div>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Rainbow Seller Hub
          </span>
          <h2 className="font-serif text-2xl font-bold text-stone-900 mt-2.5">
            Artisan Seller Portal
          </h2>
          <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
            Manage your craft catalog, track customer orders, view commission deductions, and request direct bank settlements.
          </p>
        </div>

        {/* Action Options */}
        <div className="space-y-3 pt-2">
          <Link
            href="/seller/login"
            className="w-full py-3 px-4 rounded-xl bg-stone-900 hover:bg-black text-[#F6C41E] font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all"
          >
            <span>Seller Login</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/seller/register"
            className="w-full py-3 px-4 rounded-xl border border-stone-300 hover:bg-stone-50 text-stone-800 font-semibold text-xs flex items-center justify-center gap-2 transition-all"
          >
            <span>Become a New Artisan Seller</span>
          </Link>

          {/* Quick Demo Mode for Instant Testing */}
          <div className="pt-4 border-t border-stone-100">
            <p className="text-[11px] text-stone-400 mb-2 font-medium">Quick Demo Testing Mode:</p>
            <div className="flex flex-col gap-2">
              {SEED_VENDORS.slice(0, 2).map((vnd) => (
                <button
                  key={vnd.id}
                  type="button"
                  onClick={() => selectDemoVendor(vnd)}
                  className="w-full py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Enter as {vnd.storeName}</span>
                  </span>
                  <span className="text-[10px] text-amber-700 bg-amber-200/60 px-1.5 py-0.5 rounded">Demo</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-2">
          <Link href="/" className="text-xs text-stone-400 hover:text-stone-700 font-medium">
            ← Return to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
