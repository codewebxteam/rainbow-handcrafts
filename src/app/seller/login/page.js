"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Store, 
  Sparkles, 
  ArrowRight, 
  UserCheck, 
  ShieldCheck, 
  CheckCircle2,
  Lock,
  Mail
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { SEED_VENDORS } from "@/lib/multiVendor";

export default function SellerLoginPage() {
  const router = useRouter();
  const { selectDemoVendor } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleDemoSelect = (vendorId) => {
    selectDemoVendor(vendorId);
    router.push("/vendor");
  };

  const handleFormLogin = (e) => {
    e.preventDefault();
    // Default to the first vendor for immediate login demonstration
    selectDemoVendor("vnd-terracotta-clay");
    router.push("/vendor");
  };

  return (
    <div className="min-h-screen bg-stone-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto space-y-8">
        {/* Brand */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2 mb-2">
            <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 p-1 flex items-center justify-center shadow-xs">
              <img 
                src="https://ik.imagekit.io/rainbowartz/Rainbow/rainbowLogo.png" 
                alt="Rainbow Art & Craft" 
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-serif font-bold text-xl text-stone-900">Rainbow Art &amp; Craft</span>
          </Link>
          <h1 className="text-2xl font-serif font-bold text-stone-900">
            Artisan Seller Hub Login
          </h1>
          <p className="text-xs text-stone-600">
            Access your artisan catalog, order fulfillment, and bank settlements
          </p>
        </div>

        {/* 1-Click Instant Demo Login (Flipkart Multi-Vendor Showcase) */}
        <div className="bg-gradient-to-br from-amber-50 to-stone-50 border border-amber-200/90 rounded-2xl p-5 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Instant Demo Artisan Switcher</span>
          </div>
          <p className="text-[11px] text-stone-600">
            Click any verified craft maker below to immediately launch their vendor dashboard:
          </p>

          <div className="space-y-2 pt-1">
            {SEED_VENDORS.map((v) => (
              <button
                key={v.id}
                onClick={() => handleDemoSelect(v.id)}
                type="button"
                className="w-full text-left p-3 rounded-xl bg-white border border-stone-200 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-center justify-between group shadow-2xs"
              >
                <div>
                  <h4 className="text-xs font-bold text-stone-900 group-hover:text-amber-900">
                    {v.storeName}
                  </h4>
                  <span className="text-[10px] text-stone-500">
                    {v.craftCategory} • {v.pickupAddress.city}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-bold text-amber-800">
                  <span>Enter</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Standard Email Form */}
        <form onSubmit={handleFormLogin} className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-stone-500 border-b border-stone-100 pb-2">
            Or Sign In with Credentials
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Registered Seller Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seller@mittikala.crafts"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded-xl text-xs shadow-md transition"
          >
            Sign In to Seller Hub
          </button>

          <div className="text-center pt-2">
            <Link
              href="/seller/register"
              className="text-xs font-semibold text-amber-800 hover:text-amber-900"
            >
              Don&apos;t have a seller store? Register now
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
