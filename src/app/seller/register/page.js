"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Store, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  TrendingUp, 
  CheckCircle2, 
  Building2, 
  MapPin,
  Heart,
  Users
} from "lucide-react";
import { registerVendor } from "@/lib/multiVendor";
import { useAuth } from "@/context/AuthContext";

export default function SellerRegisterPage() {
  const router = useRouter();
  const { selectDemoVendor } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    storeName: "",
    ownerName: "",
    craftCategory: "Terracotta & Pottery",
    email: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    bankName: "",
    accountHolder: "",
    accountNumber: "",
    ifsc: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const vendorPayload = {
        storeName: formData.storeName.trim(),
        ownerName: formData.ownerName.trim(),
        craftCategory: formData.craftCategory,
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        pickupAddress: {
          street: formData.street.trim(),
          city: formData.city.trim(),
          state: formData.state.trim(),
          pincode: formData.pincode.trim()
        },
        bankDetails: {
          bankName: formData.bankName.trim() || "State Bank of India",
          accountHolder: formData.accountHolder.trim() || formData.ownerName.trim(),
          accountNumber: formData.accountNumber.trim() || "912010048821901",
          ifsc: formData.ifsc.trim() || "SBIN0001234"
        },
        commissionRate: 15
      };

      const result = await registerVendor(vendorPayload);
      selectDemoVendor(result.id);
      router.push("/vendor");
    } catch (err) {
      console.error("Registration error:", err);
      // Fallback demo redirect
      selectDemoVendor("vnd-terracotta-clay");
      router.push("/vendor");
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Top Header */}
        <div className="text-center space-y-3">
          <Link href="/" className="inline-flex items-center gap-2 group mb-2">
            <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 p-1 flex items-center justify-center shadow-xs">
              <img 
                src="https://ik.imagekit.io/rainbowartz/Rainbow/rainbowLogo.png" 
                alt="Rainbow Art & Craft" 
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-serif font-bold text-xl text-stone-900">Rainbow Art &amp; Craft</span>
          </Link>

          <div className="inline-block px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-bold border border-amber-300">
            Flipkart-Style Seller Onboarding
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-stone-900 tracking-tight">
            Sell Your Handcrafted Creations to India
          </h1>
          <p className="text-sm text-stone-600 max-w-xl mx-auto">
            Join 500+ verified Indian master artisans. List your crafts, get approved by Super Admin with transparent commissions, and receive direct bi-weekly bank settlements.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-2xs text-center space-y-1.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto font-bold">
              0%
            </div>
            <h4 className="text-xs font-bold text-stone-900">Zero Listing Fee</h4>
            <p className="text-[11px] text-stone-500">Pay only when you make a craft sale</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-2xs text-center space-y-1.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
              <Building2 className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-stone-900">Direct Bank Settlements</h4>
            <p className="text-[11px] text-stone-500">Fast NEFT payouts every 14 days</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-2xs text-center space-y-1.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-stone-900">Verified Artisan Badge</h4>
            <p className="text-[11px] text-stone-500">Sold under your official workshop name</p>
          </div>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="border-b border-stone-100 pb-4">
            <h2 className="text-lg font-bold text-stone-900">Step 1: Workshop &amp; Artisan Information</h2>
            <p className="text-xs text-stone-500">How your store will appear to customers across India</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Artisan Store Name *
              </label>
              <input
                type="text"
                name="storeName"
                value={formData.storeName}
                onChange={handleChange}
                placeholder="e.g. Royal Jaipur Terracotta Studio"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Craft Category *
              </label>
              <select
                name="craftCategory"
                value={formData.craftCategory}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none bg-white"
              >
                <option value="Terracotta & Pottery">Terracotta &amp; Pottery</option>
                <option value="Handwoven Macrame & Fiber Art">Handwoven Macrame &amp; Fiber Art</option>
                <option value="Resin Art & Glass Decor">Resin Art &amp; Glass Decor</option>
                <option value="Wooden Carvings & Handpainted Frames">Wooden Carvings &amp; Handpainted Frames</option>
                <option value="Diwali Diyas & Spiritual Brass">Diwali Diyas &amp; Spiritual Brass</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Master Maker / Owner Name *
              </label>
              <input
                type="text"
                name="ownerName"
                value={formData.ownerName}
                onChange={handleChange}
                placeholder="e.g. Ramchandra Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Contact Phone / WhatsApp *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="artisan@craftstudio.in"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
              required
            />
          </div>

          <div className="border-b border-stone-100 pb-4 pt-4">
            <h2 className="text-lg font-bold text-stone-900">Step 2: Pickup Warehouse &amp; Bank Settlement</h2>
            <p className="text-xs text-stone-500">Where couriers will collect products and where earnings will be transferred</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Street Address / Workshop Location *
              </label>
              <input
                type="text"
                name="street"
                value={formData.street}
                onChange={handleChange}
                placeholder="e.g. Plot 45, Kumbhar Galli, Main Road"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                City *
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Jaipur"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                State *
              </label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Rajasthan"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Pincode *
              </label>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="302001"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-900 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-stone-100">
            <Link
              href="/seller/login"
              className="text-xs font-bold text-amber-800 hover:text-amber-900"
            >
              Already an onboarded seller? Log in
            </Link>

            <button
              type="submit"
              disabled={submitting}
              className="px-8 py-3.5 bg-amber-500 hover:bg-amber-600 disabled:bg-stone-300 text-stone-950 font-bold rounded-xl text-xs shadow-md transition flex items-center gap-2"
            >
              {submitting ? (
                <span>Creating Seller Account...</span>
              ) : (
                <>
                  <span>Complete Onboarding &amp; Open Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
