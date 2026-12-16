"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Menu, 
  Search, 
  Bell, 
  Plus, 
  Globe, 
  CheckCircle2,
  Sparkles
} from "lucide-react";

export default function AdminHeader({ setIsMobileOpen }) {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, title: "New Order #RNB-8924", time: "5 mins ago", desc: "Handcrafted Macrame Wall Hanging (₹1,499)", unread: true },
    { id: 2, title: "Low Stock Alert", time: "25 mins ago", desc: "Terracotta Hand-painted Planter (Only 2 left)", unread: true },
    { id: 3, title: "Custom Order Inquiry", time: "1 hour ago", desc: "Custom Resin Art Clock order received", unread: false },
    { id: 4, title: "New Patron Registered", time: "3 hours ago", desc: "Pooja Sharma from Mumbai joined", unread: false },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200 px-4 lg:px-8 py-3.5 flex items-center justify-between">
      {/* Left: Mobile Menu Toggle & Global Search */}
      <div className="flex items-center gap-3 lg:gap-6 flex-1 max-w-xl">
        <button
          type="button"
          onClick={() => setIsMobileOpen(true)}
          className="p-2 -ml-2 rounded-xl text-stone-700 hover:bg-stone-100 lg:hidden cursor-pointer"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Admin Search */}
        <div className="relative w-full max-w-md hidden sm:block">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            placeholder="Search craft creations, orders, patrons, SKU..."
            className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all placeholder:text-stone-400"
          />
        </div>
      </div>

      {/* Right Action Tools */}
      <div className="flex items-center gap-2.5 sm:gap-4">
        {/* System Online Badge */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Catalog Online</span>
        </div>

        {/* Quick Add Product CTA */}
        <Link
          href="/admin/products/new"
          className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-900 hover:bg-black text-amber-300 hover:text-amber-200 text-xs font-bold shadow-xs hover:shadow-sm transition-all border border-stone-800"
        >
          <Plus className="w-4 h-4 text-[#F6C41E]" />
          <span>Add Craft Product</span>
        </Link>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-white"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-stone-200 py-3 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-4 py-2 border-b border-stone-100 flex items-center justify-between">
                <h3 className="font-serif font-bold text-sm text-stone-900">Studio Notifications</h3>
                <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                  2 Unread
                </span>
              </div>
              <div className="divide-y divide-stone-100 max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className={`p-3.5 hover:bg-stone-50 transition-colors ${n.unread ? "bg-amber-50/40" : ""}`}>
                    <div className="flex justify-between items-start gap-2">
                      <p className="text-xs font-bold text-stone-900">{n.title}</p>
                      <span className="text-[10px] text-stone-400 shrink-0">{n.time}</span>
                    </div>
                    <p className="text-xs text-stone-600 mt-0.5">{n.desc}</p>
                  </div>
                ))}
              </div>
              <div className="px-4 pt-2 border-t border-stone-100 text-center">
                <Link href="/admin/orders" className="text-xs text-amber-700 font-bold hover:underline">
                  View All Orders &amp; Studio Alerts →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Live Storefront link */}
        <Link
          href="/"
          target="_blank"
          title="Open Customer Front"
          className="p-2 rounded-xl text-stone-700 hover:bg-stone-100 transition-colors flex items-center gap-1.5 text-xs font-semibold"
        >
          <Globe className="w-4 h-4 text-[#D97706]" />
          <span className="hidden md:inline">Storefront</span>
        </Link>
      </div>
    </header>
  );
}
