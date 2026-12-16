"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  PlusCircle, 
  ShoppingBag, 
  CreditCard, 
  Settings, 
  ExternalLink,
  ChevronRight,
  LogOut,
  Store,
  CheckCircle2,
  RefreshCw
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { SEED_VENDORS } from "@/lib/multiVendor";

export default function VendorSidebar({ isMobileOpen, setIsMobileOpen }) {
  const pathname = usePathname();
  const router = useRouter();
  const { vendorProfile, selectDemoVendor, user } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/seller/login");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const navItems = [
    { name: "Seller Dashboard", href: "/vendor", icon: LayoutDashboard, exact: true },
    { name: "My Craft Catalog", href: "/vendor/products", icon: Package },
    { name: "List New Creation", href: "/vendor/products/new", icon: PlusCircle, highlight: true },
    { name: "Orders & Shipments", href: "/vendor/orders", icon: ShoppingBag },
    { name: "Earnings & Settlements", href: "/vendor/payments", icon: CreditCard },
    { name: "Store & Bank Settings", href: "/vendor/settings", icon: Settings },
  ];

  const currentStoreName = vendorProfile?.storeName || "Artisan Craft Studio";
  const currentOwner = vendorProfile?.ownerName || user?.displayName || "Artisan Partner";
  const commission = vendorProfile?.commissionRate || 15;

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-stone-900/50 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-72 bg-white text-stone-800 flex flex-col transition-transform duration-300 ease-in-out border-r border-stone-200 shadow-sm
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
      `}>
        {/* Brand & Store Header */}
        <div className="p-5 border-b border-stone-100 bg-stone-50/60">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-stone-950 font-bold flex items-center justify-center text-lg shadow-xs shrink-0 border border-amber-400">
              <Store className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-bold text-sm text-stone-900 truncate" title={currentStoreName}>
                  {currentStoreName}
                </span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" title="Verified Seller" />
              </div>
              <p className="text-[11px] text-stone-500 truncate">{currentOwner}</p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-amber-100 text-amber-900 border border-amber-300">
                  Seller Hub
                </span>
                <span className="text-[9px] font-semibold text-stone-400">
                  {commission}% Fee
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-5 space-y-1 custom-scrollbar">
          <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider px-3 mb-2">
            Seller Management
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.exact 
              ? pathname === item.href 
              : pathname.startsWith(item.href) && (item.href !== "/vendor" || pathname === "/vendor");

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={`
                  flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group
                  ${isActive 
                    ? "bg-amber-50 text-amber-950 font-bold border-l-4 border-[#F6C41E] shadow-2xs" 
                    : item.highlight
                    ? "text-amber-800 bg-amber-50/70 hover:bg-amber-100/80 border border-amber-200"
                    : "text-stone-600 hover:bg-stone-100/80 hover:text-stone-950"}
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                    isActive 
                      ? "text-[#D97706]" 
                      : item.highlight 
                      ? "text-[#D97706]" 
                      : "text-stone-400 group-hover:text-stone-700"
                  }`} />
                  <span>{item.name}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {item.highlight && !isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F6C41E]"></span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-[#D97706]" />}
                </div>
              </Link>
            );
          })}

          {/* Quick Demo Switcher */}
          <div className="pt-5 mt-4 border-t border-stone-100">
            <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider px-3 mb-2 flex items-center justify-between">
              <span>Switch Demo Artisan</span>
              <RefreshCw className="w-3 h-3 text-stone-400" />
            </div>
            <div className="space-y-1">
              {SEED_VENDORS.map((vnd) => (
                <button
                  key={vnd.id}
                  type="button"
                  onClick={() => selectDemoVendor(vnd)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors flex items-center justify-between cursor-pointer ${
                    vendorProfile?.id === vnd.id 
                      ? "bg-amber-100 text-amber-950 font-bold" 
                      : "text-stone-600 hover:bg-stone-100"
                  }`}
                >
                  <span className="truncate max-w-[170px]">{vnd.storeName}</span>
                  {vendorProfile?.id === vnd.id && <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {/* Live Storefront Link */}
          <div className="pt-4">
            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium text-stone-600 hover:bg-stone-50 hover:text-stone-950 transition-all border border-stone-200 bg-stone-50/50"
            >
              <div className="flex items-center gap-2.5">
                <ExternalLink className="w-4 h-4 text-[#D97706]" />
                <span>Customer Front</span>
              </div>
              <span className="text-[10px] font-bold text-amber-800 bg-amber-100/70 px-2 py-0.5 rounded-full">
                Live
              </span>
            </Link>
          </div>
        </nav>

        {/* Vendor Footer Card */}
        <div className="p-4 border-t border-stone-200 bg-stone-50">
          <div className="flex items-center justify-between">
            <div className="min-w-0">
              <p className="text-xs font-bold text-stone-900 truncate">{currentOwner}</p>
              <p className="text-[11px] text-stone-500 truncate max-w-[150px]">{vendorProfile?.email || "seller@rainbowart.in"}</p>
            </div>
            <button 
              type="button"
              onClick={handleLogout} 
              title="Logout from Seller Hub"
              className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
